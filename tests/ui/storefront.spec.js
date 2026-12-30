import { test, expect } from '@playwright/test';

// Deterministic UI data: tests do not require or mutate a PostgreSQL database.
const products = [
  { id: 'shirt', name: "Men's Casual Shirt", brand: 'Urbanite', cat: "Men's Fashion", desc: 'Cotton, regular fit.', v: [{ id: 'shirtM', l: 'M / Blue' }, { id: 'shirtL', l: 'L / Blue' }] },
  { id: 'trouser', name: 'Slim Fit Trousers', brand: 'Classic', cat: "Men's Fashion", desc: 'Stretch fabric, mid rise.', v: [{ id: 'trs32', l: '32 / Grey' }] },
  { id: 'oil', name: 'Sunflower Oil 1L', brand: 'Golden Drop', cat: 'Groceries', desc: 'Refined, sealed pouch.', v: [{ id: 'oil1', l: '1 L' }] },
  { id: 'rice', name: 'Sona Masoori Rice 5kg', brand: 'Annapurna', cat: 'Groceries', desc: 'Aged, low starch.', v: [{ id: 'rice5', l: '5 kg' }] }
];

test.beforeEach(async ({ page }) => {
  let user = null;
  let cart = {};
  await page.route('**/api/**', async route => {
    const path = new URL(route.request().url()).pathname;
    const payload = route.request().postDataJSON();
    let result;
    if (path === '/api/state') {
      result = { user, state: {
        users: user ? [user] : [],
        stores: [
          { id: 'A', name: 'Local Shop', lat: 14.912, lng: 78.011, prep: 10, rel: .9, status: 'approved', open: true },
          { id: 'B', name: 'Closed Shop', lat: 14.913, lng: 78.011, prep: 10, rel: .9, status: 'approved', open: false },
          { id: 'C', name: 'Distant Shop', lat: 15.97, lng: 78.05, prep: 10, rel: .9, status: 'approved', open: true }
        ],
        products,
        inv: Object.fromEntries(['shirtM', 'shirtL', 'trs32', 'oil1', 'rice5'].map((id, i) => ['A|' + id, { price: [699, 799, 999, 165, 375][i], stock: 10, res: 0 }])),
        orders: [], cart, seq: 1001, audit: []
      } };
    } else if (path === '/api/auth/login' || path === '/api/auth/signup') {
      user = { id: 1, name: 'Demo Customer', email: payload.email, role: 'customer', status: 'active' };
      result = { user };
    } else if (path === '/api/auth/logout') {
      user = null;
      result = { ok: true };
    } else if (path === '/api/cart') {
      cart = payload.items;
      result = { ok: true, items: cart };
    } else result = { user };
    await route.fulfill({ json: result });
  });
  await page.goto('/');
  await expect(page.locator('.product-card')).toHaveCount(4);
});

test('storefront is visible without a login gate or horizontal overflow', async ({ page }) => {
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Good things.');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.getByRole('button', { name: 'Explore the neighbourhood' }).click();
  await expect(page.locator('#products-heading')).toBeInViewport();
});

test('search and empty state reset the home catalogue', async ({ page }) => {
  await page.getByRole('searchbox').fill('rice');
  await expect(page.locator('.product-card')).toHaveCount(1);
  await expect(page.locator('#product-count')).toContainText('1 find');
  await page.getByRole('searchbox').fill('not-a-product');
  await expect(page.getByText('No finds just yet')).toBeVisible();
  await page.getByRole('button', { name: 'Explore all products' }).click();
  await expect(page.locator('.product-card')).toHaveCount(4);
});

test('product preview preserves search and variant choices and updates the bag', async ({ page }) => {
  await page.getByRole('searchbox').fill('shirt');
  const open = page.getByRole('button', { name: "View details for Men's Casual Shirt" });
  await open.click();
  const preview = page.getByRole('dialog', { name: "Men's Casual Shirt" });
  await expect(preview).toContainText('₹699');
  await preview.getByRole('button', { name: 'L / Blue' }).click();
  await expect(preview).toContainText('₹799');
  await preview.getByRole('button', { name: 'Add to bag' }).click();
  await preview.getByRole('button', { name: 'Add one' }).click();
  await expect(preview.locator('.qty span')).toHaveText('2');
  expect(await preview.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
  await page.keyboard.press('Escape');
  await expect(open).toBeFocused();
  await expect(page.getByRole('searchbox')).toHaveValue('shirt');
  await expect(page.getByLabel("Choose variant for Men's Casual Shirt")).toHaveValue('shirtL');
  await page.locator('.product-name').click();
  await preview.getByRole('button', { name: 'Remove one' }).click();
  await preview.getByRole('button', { name: 'View bag' }).click();
  const bag = page.getByRole('dialog', { name: 'Your cart' });
  await expect(bag).toContainText('L / Blue');
  await expect(bag.locator('.qty span')).toHaveText('1');
});

test('variants, bag quantities and guest checkout work', async ({ page }) => {
  await page.getByLabel("Choose variant for Men's Casual Shirt").selectOption('shirtL');
  await page.getByRole('button', { name: "Add Men's Casual Shirt L / Blue", exact: true }).click();
  await page.getByRole('button', { name: 'Open bag, 1 items' }).click();
  const bag = page.getByRole('dialog', { name: 'Your cart' });
  await expect(bag).toContainText('L / Blue');
  await expect(bag).toContainText('799');
  await bag.getByRole('button', { name: 'More', exact: true }).click();
  await expect(bag.locator('.qty span')).toHaveText('2');
  await bag.getByRole('button', { name: 'Login to place order' }).click();
  await expect(page.getByRole('dialog', { name: 'Login', exact: true })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
});

test('bag handles stock limits, recalculation and removing the last item', async ({ page }) => {
  await page.evaluate(() => sessionStorage.setItem('cart', JSON.stringify({ oil1: 11 })));
  await page.reload();
  await page.getByRole('button', { name: 'Open bag, 11 items' }).click();
  const bag = page.getByRole('dialog');
  await expect(bag.getByRole('alert')).toContainText('No nearby store');
  await expect(bag.locator('.bag-footer')).toHaveCount(0);
  await bag.getByRole('button', { name: 'Fewer' }).click();
  await expect(bag.locator('.bag-footer strong')).toHaveText('₹1,650');
  await bag.getByRole('button', { name: /Remove Sunflower/ }).click();
  await expect(bag).toContainText('Your bag is empty');
  await bag.getByRole('button', { name: 'Keep exploring' }).click();
  await expect(bag).toHaveCount(0);
});

test('checkout resumes after login, lets customers edit and guards pending orders', async ({ page }) => {
  const orders = [];
  await page.route('**/api/orders', async route => {
    orders.push(route.request().postDataJSON());
    if (orders.length === 1) return route.fulfill({ status: 409, json: { error: 'Stock changed' } });
    await new Promise(resolve => setTimeout(resolve, 400));
    await route.fulfill({ json: { id: 123 } });
  });
  await page.getByRole('button', { name: /Add Men's Casual Shirt/ }).click();
  await page.getByRole('button', { name: 'Open bag, 1 items' }).click();
  await page.getByRole('button', { name: 'Login to place order' }).click();
  await page.locator('.demo-credentials summary').click();
  await page.getByRole('button', { name: 'Customer customer@urban.app' }).click();
  const review = page.getByRole('dialog', { name: 'Review order' });
  await expect(review).toContainText('Cash on delivery');
  await review.getByRole('button', { name: 'Edit bag' }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'More' }).click();
  await page.getByRole('button', { name: 'Review order' }).click();
  await expect(review.locator('.bag-footer strong')).toHaveText('₹1,398');
  expect(orders).toHaveLength(0);
  const place = review.getByRole('button', { name: 'Place order' });
  await place.click();
  await expect(review.getByRole('alert')).toHaveText('Stock changed');
  await place.dblclick();
  await expect(page.getByRole('heading', { name: 'My orders' })).toBeVisible();
  expect(orders).toHaveLength(2);
  expect(orders[1]).toEqual({ items: { shirtM: 2 } });
});

test('sort picker supports keyboard selection and dismissal in dark mode', async ({ page }) => {
  await page.getByRole('button', { name: 'Toggle colour theme' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  const sort = page.getByRole('combobox', { name: 'Sort products' });
  await sort.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await sort.click();
  await expect(page.locator('#product-sort:open')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(sort).toHaveValue('featured');
  await sort.press('Space');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await expect(sort).toHaveValue('price-low');
});

test('price sorting orders the displayed products and keeps filters', async ({ page }) => {
  await page.getByRole('combobox', { name: 'Sort products' }).selectOption('price-low');
  await expect(page.locator('.product-card h3')).toHaveText([
    'Sunflower Oil 1L', 'Sona Masoori Rice 5kg', "Men's Casual Shirt", 'Slim Fit Trousers'
  ]);
  await page.getByRole('combobox', { name: 'Sort products' }).selectOption('price-high');
  await expect(page.locator('.product-card h3').first()).toHaveText('Slim Fit Trousers');
  await page.getByRole('searchbox').fill('groceries');
  await expect(page.locator('.product-card')).toHaveCount(2);
  await expect(page.locator('.product-card h3').first()).toHaveText('Sona Masoori Rice 5kg');
  await expect(page.locator('#active-filter')).toContainText('groceries');
  await page.getByRole('button', { name: 'Clear filters' }).click();
  await expect(page.locator('.product-card')).toHaveCount(4);
  await expect(page.getByRole('combobox', { name: 'Sort products' })).toHaveValue('price-high');
});

test('home shows service-area information and only nearby open shops', async ({ page }) => {
  await page.locator('.delivery-location summary').click();
  await expect(page.getByText('Your local delivery area', { exact: true })).toBeVisible();
  await expect(page.locator('.delivery-area-panel')).toContainText('within 5 km');
  await page.locator('.delivery-location summary').click();
  await expect(page.locator('.nearby-store')).toHaveCount(1);
  await expect(page.locator('.nearby-store')).toContainText('Local Shop');
  await expect(page.locator('.nearby-store')).toContainText('Accepting orders');
  await page.getByRole('link', { name: /THE DAILY TOP-UP/ }).click();
  await expect(page).toHaveURL(/\?category=groceries$/);
  await expect(page.locator('.product-card')).toHaveCount(2);
  await expect(page.locator('#products-heading')).toHaveText('Groceries');
});

test('category pages support reload, scoped search and browser navigation', async ({ page }) => {
  await page.getByRole('searchbox').fill('shirt');
  await page.getByRole('link', { name: /Pantry essentials Your daily/ }).click();
  await expect(page).toHaveURL(/\?category=groceries$/);
  await page.reload();
  await expect(page.getByRole('heading', { name: 'Groceries', level: 1 })).toBeVisible();
  await expect(page.locator('.quick-hero, .category-section, .shopping-edits')).toHaveCount(0);
  await expect(page.getByRole('searchbox')).toHaveValue('');
  await expect(page.locator('.product-card h3')).toHaveText(['Sunflower Oil 1L', 'Sona Masoori Rice 5kg']);
  await expect(page.locator('#products-heading')).toBeInViewport();
  await page.getByRole('searchbox').fill('shirt');
  await page.getByRole('button', { name: 'Clear search', exact: true }).click();
  await expect(page.locator('.product-card')).toHaveCount(2);
  await page.getByRole('link', { name: "Men's Fashion" }).click();
  await expect(page.locator('.product-card h3')).toHaveText(["Men's Casual Shirt", 'Slim Fit Trousers']);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.goBack();
  await expect(page.locator('#products-heading')).toHaveText('Groceries');
  await page.getByRole('link', { name: 'Back to home' }).click();
  await page.locator('.cat-0').click();
  await expect(page.locator('#products-heading')).toHaveText('Everything');
  await expect(page.locator('.product-card')).toHaveCount(4);
});

test('theme switches smoothly without replacing the focused control and respects reduced motion', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'no-preference' });
  await page.evaluate(() => {
    const start = document.startViewTransition.bind(document);
    window.themeTransitions = [];
    document.startViewTransition = update => {
      const transition = start(update);
      window.themeTransitions.push(transition.finished);
      return transition;
    };
  });
  const toggle = page.getByRole('button', { name: 'Toggle colour theme' });
  for (const mode of ['dark', 'light']) {
    await toggle.press('Enter');
    await expect(page.locator('html')).toHaveAttribute('data-theme', mode);
    await page.evaluate(() => Promise.all(window.themeTransitions));
    await expect(toggle).toBeFocused();
  }
  await expect.poll(() => page.evaluate(() => window.themeTransitions.length)).toBe(2);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await toggle.press('Enter');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  expect(await page.evaluate(() => window.themeTransitions.length)).toBe(2);
});

test('expanding demo accounts reveals all four roles on short screens', async ({ page }) => {
  await page.setViewportSize({ width: Math.min(page.viewportSize().width, 950), height: 620 });
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();
  await page.locator('.demo-credentials summary').click();
  const roles = page.locator('.demo-account');
  await expect(roles).toHaveCount(4);
  for (const role of await roles.all()) await expect(role).toBeInViewport({ ratio: 1 });
});

test('order history shows delivery progress, private codes and filtered history', async ({ page }) => {
  const customerEmail = 'customer@urban.app';
  let status = 'store_pending';
  const base = { customerEmail, store: 'A', total: 999, items: { trs32: 1 }, createdAt: '2026-12-29T10:15:00Z' };
  await page.route('**/api/state', route => route.fulfill({ json: {
    user: { email: customerEmail, role: 'customer', name: 'Demo Customer' },
    state: { users: [], stores: [{ id: 'A', name: 'Tadipatri Textiles' }], products, inv: {}, cart: {}, orders: [
      { ...base, id: 24, status, drop: '0123' },
      { ...base, id: 23, status: 'delivered', drop: '9999' },
      { ...base, id: 22, status: 'cancelled', hist: [{ note: 'Cancelled by customer' }] },
      { ...base, id: 21, status: 'picked_up', customerEmail: 'other@example.com' }
    ] }
  } }));
  await page.reload();
  await page.getByRole('button', { name: 'My orders', exact: true }).click();
  await expect(page.locator('.order-card')).toHaveCount(3);
  await page.emulateMedia({colorScheme: page.viewportSize().width===768?'light':'dark',reducedMotion:'no-preference'});
  await expect(page.locator('.order-track .current .icon')).toBeVisible();
  const heading = await page.getByRole('heading', { name: 'My orders' }).boundingBox();
  const header = await page.locator('.store-header').boundingBox();
  expect(heading.y).toBeGreaterThanOrEqual(header.y + header.height);
  await expect(page.locator('.order-code b')).toHaveText('0123');
  await expect(page.locator('.order-track [aria-current]')).toHaveText('Placed');
  await expect(page.locator('.order-active')).toContainText('Slim Fit Trousers');
  await expect(page.locator('.order-active')).toContainText('29 Dec 2026');
  await expect(page.getByRole('button', { name: 'Cancel order' })).toHaveCount(1);
  await page.getByRole('button', { name: 'Cancel order' }).click();
  status = 'accepted';
  await expect(page.locator('.order-track [aria-current]')).toHaveText('Accepted', { timeout: 9000 });
  await expect(page.getByRole('button', { name: 'Keep order' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: 'Cancel order' })).toBeFocused();
  await page.getByRole('button', { name: 'Cancel order' }).click();
  await page.getByRole('button', { name: 'Keep order' }).click();
  await expect(page.getByRole('button', { name: 'Yes, cancel' })).toBeHidden();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.getByRole('button', { name: /^Delivered/ }).click();
  await expect(page.locator('.order-card')).toHaveCount(1);
  await expect(page.locator('.order-card')).toContainText('Order #23');
  await expect(page.locator('.order-code')).toHaveCount(0);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.getByRole('button', { name: /^Cancelled/ }).click();
  expect(await page.locator('.order-card').evaluate(card => card.getAnimations().length)).toBe(0);
  await expect(page.locator('.order-card')).toContainText('Cancelled by customer');
  await page.getByRole('button', { name: 'Continue shopping' }).click();
  await expect(page.locator('.quick-hero')).toBeVisible();
});

test('profile menu, account preferences, help and shopping shortcuts', async ({ page }) => {
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();
  await page.locator('.demo-credentials summary').click();
  await page.getByRole('button', { name: 'Customer customer@urban.app' }).click();
  const menu = page.getByRole('button', { name: 'Profile menu' });
  await menu.press('Enter');
  await expect(page.getByRole('menuitem', { name: 'Profile' })).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(page.getByRole('menuitem', { name: 'Settings' })).toBeFocused();
  await page.keyboard.press('Enter');
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('radio', { name: 'Dark' }).check();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await dialog.getByRole('button', { name: 'Profile' }).click();
  await expect(dialog).toContainText('customer@urban.app');
  expect(await dialog.locator('.account-content').evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
  await dialog.getByRole('button', { name: 'Help' }).click();
  await dialog.getByText('Where is my order?').click();
  await expect(dialog.getByText(/Open My orders/)).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(menu).toBeFocused();
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await menu.click();
  await page.getByRole('menuitem', { name: 'Profile' }).click();
  await dialog.getByRole('button', { name: /My bag/ }).click();
  await expect(dialog).toHaveAccessibleName('Your cart');
  await page.keyboard.press('Escape');
  await menu.click();
  await page.getByRole('menuitem', { name: 'Help' }).click();
  await dialog.getByRole('button', { name: 'View my orders' }).click();
  await expect(page.getByRole('heading', { name: 'My orders' })).toBeVisible();
});

test('signed-in mobile header keeps the logo and actions together', async ({ page }) => {
  await page.locator('.login-button').click();
  await page.locator('.demo-credentials summary').click();
  await page.getByRole('button', { name: 'Customer customer@urban.app' }).click();
  await page.locator('.profile-trigger').waitFor();
  for (const width of [320, 360, 375, 390, 421]) {
    await page.setViewportSize({ width, height: 740 });
    const logo = await page.locator('.store-header .logo').boundingBox();
    const actions = await page.locator('.header-actions').boundingBox();
    expect(actions.y).toBeLessThan(logo.y + logo.height);
    expect(actions.x + actions.width).toBeLessThanOrEqual(width);
  }
});

test('login, orders, theme preference and logout work', async ({ page }) => {
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();
  await page.locator('.demo-credentials summary').click();
  await page.getByRole('button', { name: 'Customer customer@urban.app' }).click();
  await expect(page.getByRole('button', { name: 'My orders', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'My orders', exact: true }).click();
  await expect(page.getByText('Your first local find is waiting.')).toBeVisible();
  // Searching from the orders screen must return to the catalogue.
  await page.getByRole('searchbox').fill('oil');
  await expect(page.locator('.product-card')).toHaveCount(1);
  await page.getByRole('button', { name: 'Toggle colour theme' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.getByRole('button', { name: 'Profile menu', exact: true }).click();
  await page.getByRole('menuitem', { name: 'Log out' }).click();
  const popup = page.getByRole('dialog', { name: 'Log out of Urban?' });
  await expect(popup.getByRole('button', { name: 'Cancel' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(popup).toBeHidden();
  await page.getByRole('button', { name: 'Profile menu' }).click();
  await page.getByRole('menuitem', { name: 'Log out' }).click();
  await popup.getByRole('button', { name: 'Log out' }).click();
  await expect(page.getByRole('button', { name: 'Sign in', exact: true })).toBeVisible();
});

test('login close icon and keyboard focus stay usable', async ({ page }) => {
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();
  const dialog = page.getByRole('dialog', { name: 'Login', exact: true });
  await page.keyboard.press('Tab');
  expect(await dialog.evaluate(el => el.contains(document.activeElement))).toBe(true);
  // The icon itself is a nested SVG: clicking it must close the modal.
  await page.getByRole('button', { name: 'Close login' }).locator('svg').click();
  await expect(dialog).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Sign in', exact: true })).toBeFocused();
});

test('signup accepts a valid email without requiring an optional phone', async ({ page }) => {
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();
  await page.locator('.seg').getByRole('button', { name: 'Create account' }).click();
  await page.getByLabel('Your name', { exact: true }).fill('Local Customer');
  await page.getByLabel('Email', { exact: true }).fill('local@example.com');
  await page.getByLabel('Password', { exact: true }).fill('TestPassword123');
  await page.locator('button[type=submit]').click();
  await expect(page.getByRole('button', { name: 'My orders', exact: true })).toBeVisible();
});

test('login validates fields and password visibility preserves the value', async ({ page }) => {
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();
  await page.locator('.auth-submit').click();
  await expect(page.locator('#lg-email')).toHaveAttribute('aria-invalid', 'true');
  await expect(page.locator('#lg-email')).toBeFocused();
  await page.getByLabel('Email', { exact: true }).fill('neighbour@example.com');
  await page.getByLabel('Password', { exact: true }).fill('My password 123');
  await page.getByRole('button', { name: 'Show password', exact: true }).click();
  await expect(page.locator('#lg-pw')).toHaveAttribute('type', 'text');
  await expect(page.locator('#lg-pw')).toHaveValue('My password 123');
  await page.getByRole('button', { name: 'Hide password', exact: true }).click();
  await expect(page.locator('#lg-pw')).toHaveAttribute('type', 'password');
});

test('signup role choices preserve details and explain partner approval', async ({ page }) => {
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();
  await page.locator('.auth-tabs').getByRole('button', { name: 'Create account' }).click();
  await page.getByLabel('Your name', { exact: true }).fill('Local Partner');
  await page.getByLabel('Email', { exact: true }).fill('partner@example.com');
  await page.getByLabel('Password', { exact: true }).fill('PartnerPassword123');
  await page.getByRole('radio', { name: 'Sell', exact: true }).check();
  await expect(page.getByLabel('Your name', { exact: true })).toHaveValue('Local Partner');
  await expect(page.getByLabel('Shop name', { exact: true })).toBeVisible();
  await expect(page.getByText('Your store will be reviewed before it can receive orders.')).toBeVisible();
  await page.locator('.auth-submit').click();
  await expect(page.locator('#su-shop')).toHaveAttribute('aria-invalid', 'true');
  await page.getByRole('radio', { name: 'Deliver', exact: true }).check();
  await expect(page.getByLabel('Vehicle number', { exact: true })).toBeVisible();
  await expect(page.getByLabel('Email', { exact: true })).toHaveValue('partner@example.com');
  await expect(page.getByText('Your rider account will be reviewed before you can take deliveries.')).toBeVisible();
});

test('signup sends a contact phone without a simulated OTP', async ({ page }) => {
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();
  await page.locator('.auth-tabs').getByRole('button', { name: 'Create account' }).click();
  await page.getByLabel('Your name', { exact: true }).fill('Local Customer');
  await page.getByLabel('Email', { exact: true }).fill('contact@example.com');
  await page.getByLabel('Password', { exact: true }).fill('CustomerPassword123');
  await page.getByLabel('Mobile number').fill('98765 43210');
  await expect(page.getByRole('button', { name: 'Send demo OTP' })).toHaveCount(0);
  const request = page.waitForRequest('**/api/auth/signup');
  await page.locator('.auth-submit').click();
  expect((await request).postDataJSON().phone).toBe('9876543210');
  await expect(page.getByRole('button', { name: 'My orders', exact: true })).toBeVisible();
});

test('failed login preserves entries and re-enables submission', async ({ page }) => {
  await page.route('**/api/auth/login', route => route.fulfill({ status: 401, json: { error: 'Email or password is incorrect.' } }));
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();
  await page.getByLabel('Email', { exact: true }).fill('customer@example.com');
  await page.getByLabel('Password', { exact: true }).fill('WrongPassword123');
  await page.locator('.auth-submit').click();
  await expect(page.getByRole('alert')).toContainText('Email or password is incorrect.');
  await expect(page.getByLabel('Email', { exact: true })).toHaveValue('customer@example.com');
  await expect(page.getByLabel('Password', { exact: true })).toHaveValue('WrongPassword123');
  await expect(page.locator('.auth-submit')).toBeEnabled();
});

test('switching account modes keeps email, focus and a single usable form', async ({ page }) => {
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();
  await page.locator('#lg-email').fill('switch@example.com');
  await page.locator('#lg-pw').fill('LoginOnly');
  const tabs = page.locator('.auth-tabs');
  await tabs.getByText('Create account').click();
  await expect(page.locator('#su-email')).toHaveValue('switch@example.com');
  await expect(page.locator('#su-pw')).toHaveValue('');
  await expect(tabs.getByText('Create account')).toBeFocused();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await tabs.getByText('Login').click();
  await expect(page.locator('#lg-email')).toHaveValue('switch@example.com');
  await expect(page.locator('#lg-pw')).toHaveValue('');
  await expect(page.locator('#authform')).toHaveCount(1);
  expect(await page.locator('.auth-modal').evaluate(el => el.getAnimations({subtree:true}).length)).toBe(0);
});

test('pending login prevents duplicate submissions', async ({ page }) => {
  let release;
  const gate = new Promise(resolve => { release = resolve; });
  let calls = 0;
  await page.route('**/api/auth/login', async route => {
    calls++;
    await gate;
    await route.fulfill({ status: 401, json: { error: 'Email or password is incorrect.' } });
  });
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();
  await page.getByLabel('Email', { exact: true }).fill('customer@example.com');
  await page.getByLabel('Password', { exact: true }).fill('WrongPassword123');
  try {
    await page.locator('.auth-submit').click();
    await expect(page.locator('#authform')).toHaveAttribute('aria-busy', 'true');
    await expect(page.locator('.auth-submit')).toBeDisabled();
    await page.locator('#authform').evaluate(form => form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })));
    await expect.poll(() => calls).toBe(1);
  } finally { release(); }
  await expect(page.getByRole('alert')).toBeVisible();
});
