import { test, expect } from '@playwright/test';

async function dashboard(page, role, extraOrders = [], configure = () => {}) {
  const rider = { name: 'Ravi', role: 'rider', email: 'ravi@example.com', status: 'approved' };
  const owner = { name: 'Priya', role: 'store', email: 'owner@example.com', storeId: 'A' };
  const user = role === 'store' ? owner : role === 'rider' ? rider : { name: 'Sam', email: 'admin@example.com', role };
  const order = { id: 42, store: 'A', items: { rice5: 1 }, total: 375, pick: '0123', drop: '4567',
    status: { store: 'store_pending', rider: 'rider_assigned', admin: 'ready_for_pickup' }[role],
    rider: role === 'rider' ? rider.email : null };
  const state = {
    users: [owner, rider], orders: [order, ...extraOrders.map(fields => ({ ...order, ...fields }))], audit: [],
    products: [{ id: 'rice', name: 'Rice', v: [{ id: 'rice5', l: '5kg' }] }],
    stores: [{ id: 'A', name: 'Local shop', open: true, status: 'approved', lat: 14.91, lng: 78.01, prep: 10, rel: .95 }],
    inv: { 'A|rice5': { stock: 9, res: 1, price: 375 } }
  };
  configure(state);
  const actions = [];
  await page.route('**/api/**', async route => {
    const path = new URL(route.request().url()).pathname;
    if (path === '/api/state') return route.fulfill({ json: { user: actions.some(([a]) => a === 'logout') ? null : user, state } });
    const action = path.split('/').pop();
    actions.push([action, route.request().postDataJSON()]);
    if (action === 'logout') return route.fulfill({ json: { ok: true } });
    if (action === 'approve-rider' || action === 'approve-store') {
      const { email, storeId } = route.request().postDataJSON();
      const target = email ? state.users.find(u => u.email === email) : state.stores.find(s => s.id === storeId);
      target.status = 'approved';
      return route.fulfill({ json: { ok: true } });
    }
    if (action === 'assign-rider') order.rider = route.request().postDataJSON().riderEmail;
    order.status = { 'accept-order': 'accepted', 'pick-up-order': 'picked_up',
      'start-delivery': 'out_for_delivery', 'complete-delivery': 'delivered', 'assign-rider': 'rider_assigned' }[action];
    await route.fulfill({ json: { ok: true } });
  });
  await page.goto('/');
  await expect(page.locator('.work-list')).toContainText('Order #42');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  return actions;
}

for (const role of ['store', 'rider', 'admin']) {
  test(role + ' logout requires confirmation', async ({ page }) => {
    const actions = await dashboard(page, role);
    const trigger = page.locator('.partner-header').getByRole('button', { name: 'Log out' });
    const popup = page.getByRole('dialog', { name: 'Log out of Urban?' });
    await trigger.click();
    await popup.getByRole('button', { name: 'Cancel' }).click();
    await expect(popup).toBeHidden();
    expect(actions).toHaveLength(0);
    await trigger.click();
    await popup.getByRole('button', { name: 'Log out' }).click();
    await expect(page.getByRole('button', { name: 'Sign in', exact: true })).toBeVisible();
    expect(actions).toEqual([['logout', {}]]);
  });
}

test('store queues, inventory search and order status', async ({ page }) => {
  const actions = await dashboard(page, 'store');
  await page.getByRole('button', { name: 'Accept', exact: true }).click();
  await expect(page.getByText('Start preparing')).toBeVisible();
  await expect(page.locator('#toast')).toHaveText('Order accepted.');
  expect(actions[0][0]).toBe('accept-order');
  await page.getByRole('button', { name: /^Inventory/ }).click();
  await expect(page.locator('.work-card')).toContainText('8 available');
  await page.getByRole('searchbox').fill('shirt');
  await expect(page.locator('.work-empty')).toBeVisible();
  await page.getByRole('searchbox').fill('rice');
  await expect(page.locator('.work-card')).toBeVisible();
});

test('rider pickup and completion preserve leading zeros and reject incorrect codes', async ({ page }) => {
  const actions = await dashboard(page, 'rider');
  await expect(page.locator('.rider-directions')).toHaveAttribute('href', /destination=14.91,78.01/);
  await expect(page.locator('.rider-cash')).toContainText('₹375');
  await page.getByRole('searchbox').fill('local shop');
  await expect(page.locator('.rider-job')).toBeVisible();
  await page.getByLabel('Pickup code').fill('01');
  await page.getByRole('button', { name: 'Refresh' }).click();
  await expect(page.getByLabel('Pickup code')).toHaveValue('01');
  await expect(page.getByRole('button', {name: 'Updated'})).toBeVisible();
  await page.getByLabel('Pickup code').fill('9999');
  await page.getByText('Confirm pickup').click();
  expect(actions).toHaveLength(0);
  await page.getByLabel('Pickup code').fill('0123');
  await page.getByText('Confirm pickup').click();
  await page.getByRole('button', {name: 'Start delivery'}).click();
  await expect(page.locator('#toast')).toHaveText('Order out for delivery.');
  await expect(page.locator('.rider-directions')).toContainText('demo drop-off');
  await expect(page.getByLabel('Delivery code')).toHaveValue('');
  await page.getByLabel('Delivery code').fill('4567');
  await page.getByLabel('Delivery code').press('Enter');
  await expect(page.locator('.work-empty')).toBeVisible();
  expect(actions[0]).toEqual(['pick-up-order', { orderId: '42', code: '0123' }]);
  await page.getByRole('button', { name: /^Completed/ }).click();
  await expect(page.locator('.work-card')).toContainText('Delivered');
});

test('rider sees ready orders without pickup controls until assigned', async ({ page }) => {
  await dashboard(page, 'rider', [
    { id: 43, status: 'ready_for_pickup', rider: null },
    { id: 44, status: 'ready_for_pickup', rider: 'another@example.com' }
  ]);
  const waiting = page.locator('.rider-waiting');
  await expect(waiting).toContainText('Order #43');
  await expect(waiting).toContainText('Awaiting assignment');
  await expect(waiting.locator('input, button')).toHaveCount(0);
  await expect(page.locator('.work-list')).not.toContainText('Order #44');
  await expect(page.locator('.work-list > :first-child')).toContainText('Order #42');
});

test('rider prioritizes deliveries in transit and only sees assigned work', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
  await dashboard(page, 'rider', [
    { id: 43, status: 'out_for_delivery' },
    { id: 44, rider: 'another@example.com' },
    { id: 45, status: 'delivered' }
  ]);
  await expect(page.locator('.rider-job')).toHaveCount(2);
  await expect(page.locator('.rider-job').first()).toContainText('Order #43');
  await page.getByRole('searchbox').fill('42');
  await expect(page.locator('.rider-job:visible')).toHaveCount(1);
  await page.getByRole('button', { name: /^Completed/ }).click();
  await expect(page.locator('.rider-history')).toContainText('Order #45');
  await expect(page.locator('.rider-history input')).toHaveCount(0);
});

test('admin assigns approved rider and reviews store availability', async ({ page }) => {
  const actions = await dashboard(page, 'admin');
  await page.getByRole('combobox').selectOption('ravi@example.com');
  await page.getByText('Assign rider').click();
  await expect(page.locator('.work-card')).toContainText('Rider assigned');
  await expect(page.locator('#toast')).toHaveText('Rider assigned to order #42.');
  expect(actions[0]).toEqual(['assign-rider', { orderId: '42', riderEmail: 'ravi@example.com' }]);
  await page.getByRole('button', { name: /^Stores/ }).click();
  await expect(page.getByText('Close shop')).toBeVisible();
});

test('admin shortcuts filter orders and show only delivered revenue', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await dashboard(page, 'admin', [
    { id: 43, status: 'out_for_delivery', rider: 'ravi@example.com' },
    { id: 44, status: 'delivered', total: 999, comm: 99.9 },
    { id: 45, status: 'cancelled' }
  ]);
  await expect(page.locator('.admin-sales strong')).toHaveText('₹999');
  await expect(page.locator('.admin-sales b')).toHaveText('₹99.90');
  await page.getByRole('button', { name: /Awaiting rider/ }).click();
  await expect(page.locator('.admin-order:visible')).toHaveCount(1);
  await expect(page.locator('.admin-assign option').last()).toContainText('1 active');
  await page.getByRole('button', { name: /^Delivered/ }).click();
  await expect(page.locator('.admin-order:visible')).toContainText('Order #44');
  await page.getByRole('searchbox').fill('no such shop');
  await expect(page.locator('.work-empty')).toBeVisible();
});

test('admin reviews pending partners and unlocks assignment after rider approval', async ({ page }) => {
  const actions = await dashboard(page, 'admin', [], state => {
    state.users[1].status = 'pending';
    state.stores[0].status = 'pending';
  });
  await expect(page.getByText('No approved riders yet.')).toBeVisible();
  await page.getByRole('button', { name: /Pending approvals/ }).click();
  await expect(page.locator('.admin-partner')).toHaveCount(2);
  await page.getByRole('button', { name: 'Approve rider' }).click();
  await expect(page.locator('.admin-partner')).toHaveCount(1);
  await page.getByRole('button', { name: 'Approve store' }).click();
  await expect(page.locator('.work-empty')).toBeVisible();
  expect(actions).toEqual([['approve-rider', { email: 'ravi@example.com' }], ['approve-store', { storeId: 'A' }]]);
  await page.getByRole('button', { name: /^Orders/ }).click();
  await expect(page.getByRole('combobox')).toBeVisible();
});
