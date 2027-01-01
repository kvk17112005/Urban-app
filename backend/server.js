import { createRequire } from 'module';
import { fileURLToPath } from 'url';
import path from 'path';

const require = createRequire(import.meta.url);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

'use strict';

require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const http = require('http');
const fs = require('fs');
const crypto = require('crypto');
const { promisify } = require('util');
const { Pool } = require('pg');
const { initializeApp: initializeFirebaseAdminApp, applicationDefault, cert } = require('firebase-admin/app');
const { getAuth: getFirebaseAuth } = require('firebase-admin/auth');
const { getMessaging: getFirebaseMessaging } = require('firebase-admin/messaging');

const port = Number(process.env.PORT || 3000);
const demoFile = path.join(__dirname, 'spring/src/main/resources/legacy-index.html');
const scrypt = promisify(crypto.scrypt);
const SESSION_DAYS = 7;
const RADIUS_KM = 5;
const ASSIGNMENT_RADII_KM = [5, 10, 15];
const PRICE_TOLERANCE = 0.10;
const COMMISSION_RATE = 0.10;
const WEIGHTS = { availability: 0.40, distance: 0.25, preparation: 0.20, reliability: 0.15 };
const CENTER = { lat: 14.91, lng: 78.01 };
const PRODUCTS = [
  { id: 'shirt', name: "Men's Casual Shirt", brand: 'Urbanite', category: "Men's Fashion", description: 'Cotton, regular fit.', variants: [['shirtM', 'M / Blue'], ['shirtL', 'L / Blue']] },
  { id: 'trouser', name: 'Slim Fit Trousers', brand: 'Classic', category: "Men's Fashion", description: 'Stretch fabric, mid rise.', variants: [['trs32', '32 / Grey'], ['trs34', '34 / Grey']] },
  { id: 'oil', name: 'Sunflower Oil 1L', brand: 'Golden Drop', category: 'Groceries', description: 'Refined, sealed pouch.', variants: [['oil1', '1 L']] },
  { id: 'rice', name: 'Sona Masoori Rice 5kg', brand: 'Annapurna', category: 'Groceries', description: 'Aged, low starch.', variants: [['rice5', '5 kg']] }
];
const STORES = [
  { id: 'A', name: 'Sri Lakshmi Textiles', lat: 14.912, lng: 78.011, prep: 10, rel: 0.90 },
  { id: 'B', name: "Balaji Men's Wear", lat: 14.93, lng: 78.02, prep: 20, rel: 0.80 },
  { id: 'C', name: 'Venkateswara Stores', lat: 14.97, lng: 78.05, prep: 10, rel: 0.90 }
];
const INVENTORY = [
  ['A', 'shirtM', 699, 5], ['B', 'shirtM', 649, 2], ['C', 'shirtM', 749, 8], ['A', 'shirtL', 799, 1],
  ['A', 'trs32', 999, 3], ['B', 'trs32', 949, 4], ['A', 'oil1', 165, 10], ['B', 'oil1', 158, 6],
  ['B', 'rice5', 360, 8], ['A', 'rice5', 375, 4]
];

if (!process.env.DATABASE_URL) {
  console.error('DATABASE_URL is missing. Set it in .env.');
  process.exit(1);
}

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  // pg honors sslmode in DATABASE_URL, including local connections without TLS.
});

function httpError(status, message) {
  const error = new Error(message);
  error.status = status;
  return error;
}

async function initializeDatabase() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id BIGSERIAL PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT,
      name TEXT NOT NULL,
      role TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'active',
      store_id TEXT,
      vehicle TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
    CREATE TABLE IF NOT EXISTS auth_sessions (
      token_hash TEXT PRIMARY KEY,
      user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      expires_at TIMESTAMPTZ NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
    CREATE INDEX IF NOT EXISTS auth_sessions_expires_at_idx ON auth_sessions(expires_at);

    CREATE TABLE IF NOT EXISTS stores (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      lat DOUBLE PRECISION NOT NULL,
      lng DOUBLE PRECISION NOT NULL,
      prep_minutes INTEGER NOT NULL DEFAULT 15,
      reliability DOUBLE PRECISION NOT NULL DEFAULT 0.8,
      status TEXT NOT NULL DEFAULT 'pending',
      open BOOLEAN NOT NULL DEFAULT TRUE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
    CREATE TABLE IF NOT EXISTS products (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      brand TEXT,
      category TEXT,
      description TEXT,
      position INTEGER NOT NULL DEFAULT 0,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
    CREATE TABLE IF NOT EXISTS product_variants (
      variant_id TEXT PRIMARY KEY,
      product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
      label TEXT NOT NULL,
      position INTEGER NOT NULL DEFAULT 0
    );
    CREATE TABLE IF NOT EXISTS inventory (
      store_id TEXT NOT NULL REFERENCES stores(id) ON DELETE CASCADE,
      variant_id TEXT NOT NULL REFERENCES product_variants(variant_id),
      price NUMERIC(10,2) NOT NULL CHECK (price > 0),
      stock INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0),
      reserved INTEGER NOT NULL DEFAULT 0 CHECK (reserved >= 0 AND reserved <= stock),
      PRIMARY KEY (store_id, variant_id)
    );
    CREATE TABLE IF NOT EXISTS shopping_carts (
      user_id BIGINT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
    CREATE TABLE IF NOT EXISTS shopping_cart_items (
      user_id BIGINT NOT NULL REFERENCES shopping_carts(user_id) ON DELETE CASCADE,
      variant_id TEXT NOT NULL REFERENCES product_variants(variant_id),
      quantity INTEGER NOT NULL CHECK (quantity > 0 AND quantity <= 50),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      PRIMARY KEY (user_id, variant_id)
    );
    CREATE TABLE IF NOT EXISTS orders (
      id BIGSERIAL PRIMARY KEY,
      customer_email TEXT NOT NULL,
      customer_user_id BIGINT REFERENCES users(id),
      store_id TEXT NOT NULL REFERENCES stores(id),
      rider_email TEXT,
      rider_user_id BIGINT REFERENCES users(id),
      status TEXT NOT NULL DEFAULT 'store_pending',
      items JSONB NOT NULL,
      total NUMERIC(10,2) NOT NULL,
      pickup_code TEXT,
      delivery_code TEXT,
      commission NUMERIC(10,2) NOT NULL DEFAULT 0,
      history JSONB NOT NULL DEFAULT '[]'::jsonb,
      tried_stores TEXT[] NOT NULL DEFAULT '{}',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
    CREATE TABLE IF NOT EXISTS order_items (
      order_id BIGINT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
      variant_id TEXT NOT NULL REFERENCES product_variants(variant_id),
      quantity INTEGER NOT NULL CHECK (quantity > 0),
      unit_price NUMERIC(10,2) NOT NULL CHECK (unit_price > 0),
      PRIMARY KEY (order_id, variant_id)
    );
    CREATE TABLE IF NOT EXISTS order_status_history (
      id BIGSERIAL PRIMARY KEY,
      order_id BIGINT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
      actor_user_id BIGINT REFERENCES users(id) ON DELETE SET NULL,
      from_status TEXT,
      to_status TEXT NOT NULL,
      note TEXT NOT NULL DEFAULT '',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
    CREATE TABLE IF NOT EXISTS audit_events (
      id BIGSERIAL PRIMARY KEY,
      request_id UUID NOT NULL,
      actor_user_id BIGINT REFERENCES users(id) ON DELETE SET NULL,
      actor_email TEXT,
      actor_name TEXT,
      actor_role TEXT,
      action TEXT NOT NULL,
      entity_type TEXT NOT NULL,
      entity_id TEXT NOT NULL,
      before_state JSONB,
      after_state JSONB,
      details JSONB NOT NULL DEFAULT '{}'::jsonb,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    ALTER TABLE orders ADD COLUMN IF NOT EXISTS customer_user_id BIGINT REFERENCES users(id);
    ALTER TABLE orders ADD COLUMN IF NOT EXISTS rider_user_id BIGINT REFERENCES users(id);
    ALTER TABLE orders ADD COLUMN IF NOT EXISTS tried_stores TEXT[] NOT NULL DEFAULT '{}';
    ALTER TABLE orders ADD COLUMN IF NOT EXISTS pickup_lat DOUBLE PRECISION;
    ALTER TABLE orders ADD COLUMN IF NOT EXISTS pickup_lng DOUBLE PRECISION;
    ALTER TABLE orders ADD COLUMN IF NOT EXISTS delivery_lat DOUBLE PRECISION;
    ALTER TABLE orders ADD COLUMN IF NOT EXISTS delivery_lng DOUBLE PRECISION;
    ALTER TABLE orders ADD COLUMN IF NOT EXISTS delivery_distance_km DOUBLE PRECISION;
    ALTER TABLE orders ADD COLUMN IF NOT EXISTS estimated_minutes INTEGER;
    ALTER TABLE orders ADD COLUMN IF NOT EXISTS payout NUMERIC(10,2);
    ALTER TABLE orders ADD COLUMN IF NOT EXISTS incentive NUMERIC(10,2) NOT NULL DEFAULT 0;
    ALTER TABLE orders ADD COLUMN IF NOT EXISTS heavy_order BOOLEAN NOT NULL DEFAULT FALSE;
    ALTER TABLE orders ADD COLUMN IF NOT EXISTS assignment_radius_km INTEGER NOT NULL DEFAULT 2;
    ALTER TABLE orders ADD COLUMN IF NOT EXISTS assignment_broadcast_at TIMESTAMPTZ;
    ALTER TABLE orders ADD COLUMN IF NOT EXISTS assignment_deadline TIMESTAMPTZ;
    ALTER TABLE orders ADD COLUMN IF NOT EXISTS assignment_attempt INTEGER NOT NULL DEFAULT 0;
    ALTER TABLE orders ADD COLUMN IF NOT EXISTS assignment_status TEXT;
    ALTER TABLE orders ADD COLUMN IF NOT EXISTS rejected_rider_ids BIGINT[] NOT NULL DEFAULT '{}';
    ALTER TABLE orders ADD COLUMN IF NOT EXISTS waiting_started_at TIMESTAMPTZ;
    ALTER TABLE users ADD COLUMN IF NOT EXISTS phone TEXT;
    ALTER TABLE users ADD COLUMN IF NOT EXISTS firebase_uid TEXT;
    ALTER TABLE users ADD COLUMN IF NOT EXISTS lat DOUBLE PRECISION;
    ALTER TABLE users ADD COLUMN IF NOT EXISTS lng DOUBLE PRECISION;
    ALTER TABLE users ADD COLUMN IF NOT EXISTS online BOOLEAN NOT NULL DEFAULT FALSE;
    ALTER TABLE users ADD COLUMN IF NOT EXISTS available BOOLEAN NOT NULL DEFAULT TRUE;
    ALTER TABLE users ADD COLUMN IF NOT EXISTS location_updated_at TIMESTAMPTZ;
    ALTER TABLE users ADD COLUMN IF NOT EXISTS fcm_token TEXT;
    ALTER TABLE users ALTER COLUMN password_hash DROP NOT NULL;
    CREATE UNIQUE INDEX IF NOT EXISTS users_firebase_uid_uidx ON users(firebase_uid) WHERE firebase_uid IS NOT NULL;
    ALTER TABLE products ADD COLUMN IF NOT EXISTS position INTEGER NOT NULL DEFAULT 0;
    ALTER TABLE product_variants ADD COLUMN IF NOT EXISTS position INTEGER NOT NULL DEFAULT 0;
    CREATE INDEX IF NOT EXISTS orders_customer_user_idx ON orders(customer_user_id, created_at DESC);
    CREATE INDEX IF NOT EXISTS orders_store_idx ON orders(store_id, created_at DESC);
    CREATE INDEX IF NOT EXISTS orders_rider_user_idx ON orders(rider_user_id, created_at DESC);
    CREATE INDEX IF NOT EXISTS order_status_history_order_idx ON order_status_history(order_id, created_at);
    CREATE INDEX IF NOT EXISTS audit_events_created_idx ON audit_events(created_at DESC);
    CREATE INDEX IF NOT EXISTS audit_events_entity_idx ON audit_events(entity_type, entity_id, created_at DESC);

    DO $$ BEGIN
      IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'users_store_id_fkey') THEN
        ALTER TABLE users ADD CONSTRAINT users_store_id_fkey FOREIGN KEY (store_id) REFERENCES stores(id);
      END IF;
      IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'inventory_variant_id_fkey') THEN
        ALTER TABLE inventory ADD CONSTRAINT inventory_variant_id_fkey FOREIGN KEY (variant_id) REFERENCES product_variants(variant_id);
      END IF;
    END $$;
  `);

  for (const [productPosition, product] of PRODUCTS.entries()) {
    await pool.query(
      `INSERT INTO products (id, name, brand, category, description, position)
       VALUES ($1, $2, $3, $4, $5, $6)
       ON CONFLICT (id) DO UPDATE SET position = EXCLUDED.position`,
      [product.id, product.name, product.brand, product.category, product.description, productPosition]
    );
    for (const [variantPosition, [variantId, label]] of product.variants.entries()) {
      await pool.query(
        `INSERT INTO product_variants (variant_id, product_id, label, position)
         VALUES ($1, $2, $3, $4)
         ON CONFLICT (variant_id) DO UPDATE SET position = EXCLUDED.position`,
        [variantId, product.id, label, variantPosition]
      );
    }
  }
  for (const store of STORES) {
    await pool.query(
      `INSERT INTO stores (id, name, lat, lng, prep_minutes, reliability, status, open)
       VALUES ($1, $2, $3, $4, $5, $6, 'pending', TRUE) ON CONFLICT (id) DO NOTHING`,
      [store.id, store.name, store.lat, store.lng, store.prep, store.rel]
    );
  }
  await pool.query(
    `UPDATE stores SET status = 'pending'
     WHERE id = ANY($1::text[])
       AND NOT EXISTS (SELECT 1 FROM users WHERE users.store_id = stores.id AND users.role = 'store')`,
    [STORES.map(store => store.id)]
  );
  for (const [storeId, variantId, price, stock] of INVENTORY) {
    await pool.query(
      `INSERT INTO inventory (store_id, variant_id, price, stock, reserved)
       VALUES ($1, $2, $3, $4, 0) ON CONFLICT (store_id, variant_id) DO NOTHING`,
      [storeId, variantId, price, stock]
    );
  }
  await pool.query('DELETE FROM auth_sessions WHERE expires_at <= NOW()');
  await bootstrapAdmin();
  await bootstrapDemoAccounts();
}

async function bootstrapAdmin() {
  const email = (process.env.BOOTSTRAP_ADMIN_EMAIL || '').trim().toLowerCase();
  const password = process.env.BOOTSTRAP_ADMIN_PASSWORD || '';
  if (!email && !password) return;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 12 || password.length > 128) {
    throw new Error('Set a valid BOOTSTRAP_ADMIN_EMAIL and a 12-128 character BOOTSTRAP_ADMIN_PASSWORD.');
  }
  const existing = await pool.query('SELECT role FROM users WHERE email = $1', [email]);
  if (existing.rows[0]) {
    if (existing.rows[0].role !== 'admin') throw new Error('BOOTSTRAP_ADMIN_EMAIL belongs to a non-admin account.');
    await pool.query(
      'UPDATE users SET password_hash = $1, name = $2, status = $3 WHERE email = $4',
      [await hashPassword(password), 'URBAN Admin', 'active', email]
    );
    return;
  }
  await pool.query(
    `INSERT INTO users (email, password_hash, name, role, status)
     VALUES ($1, $2, 'URBAN Admin', 'admin', 'active')`,
    [email, await hashPassword(password)]
  );
}

async function bootstrapDemoAccounts() {
  const accounts = [
    {
      email: process.env.DEMO_CUSTOMER_EMAIL || 'customer@urban.app',
      password: process.env.DEMO_CUSTOMER_PASSWORD || 'Customer@2026',
      name: 'Demo Customer',
      role: 'customer',
      status: 'active',
      storeId: null,
      vehicle: null
    },
    {
      email: process.env.DEMO_STORE_EMAIL || 'store@urban.app',
      password: process.env.DEMO_STORE_PASSWORD || 'Store@2026',
      name: 'Demo Store',
      role: 'store',
      status: 'active',
      storeId: 'A',
      vehicle: null
    },
    {
      email: process.env.DEMO_RIDER_EMAIL || 'rider@urban.app',
      password: process.env.DEMO_RIDER_PASSWORD || 'Rider@2026',
      name: 'Demo Rider',
      role: 'rider',
      status: 'approved',
      storeId: null,
      vehicle: 'Demo Bike'
    }
  ];

  await pool.query("UPDATE stores SET status = 'approved', open = TRUE WHERE id = 'A'");

  for (const account of accounts) {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(account.email)) {
      throw new Error(`Invalid demo account email: ${account.email}`);
    }
    if (account.password.length < 8 || account.password.length > 128) {
      throw new Error(`Demo password for ${account.email} must be between 8 and 128 characters.`);
    }

    await pool.query(
      `INSERT INTO users (email, password_hash, name, role, status, store_id, vehicle, lat, lng)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       ON CONFLICT (email) DO UPDATE SET
         password_hash = EXCLUDED.password_hash,
         name = EXCLUDED.name,
         role = EXCLUDED.role,
         status = EXCLUDED.status,
         store_id = EXCLUDED.store_id,
         vehicle = EXCLUDED.vehicle,
         lat = EXCLUDED.lat,
         lng = EXCLUDED.lng`,
      [account.email.trim().toLowerCase(), await hashPassword(account.password), account.name,
        account.role, account.status, account.storeId, account.vehicle,
        account.role === 'rider' ? CENTER.lat : null, account.role === 'rider' ? CENTER.lng : null]
    );
  }
}

function json(response, status, body) {
  response.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
  response.end(JSON.stringify(body));
}

function cookieOptions(request, maxAge) {
  const secure = request.headers['x-forwarded-proto'] === 'https';
  return `Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secure ? '; Secure' : ''}`;
}

function getSessionToken(request) {
  const entry = (request.headers.cookie || '').split(';').map(part => part.trim()).find(part => part.startsWith('urban_session='));
  return entry ? decodeURIComponent(entry.slice('urban_session='.length)) : null;
}

function hashToken(token) {
  return crypto.createHash('sha256').update(token).digest('hex');
}

async function readJson(request) {
  let raw = '';
  for await (const chunk of request) {
    raw += chunk;
    if (raw.length > 16_384) throw httpError(413, 'Request body is too large.');
  }
  let body;
  try {
    body = JSON.parse(raw || '{}');
  } catch {
    throw httpError(400, 'Request body must be valid JSON.');
  }
  if (!body || typeof body !== 'object' || Array.isArray(body)) throw httpError(400, 'Request body must be a JSON object.');
  return body;
}

function publicUser(row, includePhone = true) {
  const user = {
    id: Number(row.id),
    email: row.email,
    name: row.name,
    role: row.role,
    status: row.status,
    storeId: row.store_id || undefined,
    vehicle: row.vehicle || undefined,
    lat: row.lat == null ? undefined : Number(row.lat),
    lng: row.lng == null ? undefined : Number(row.lng),
    online: Boolean(row.online),
    available: row.available !== false,
    locationUpdatedAt: row.location_updated_at ? new Date(row.location_updated_at).toISOString() : null
  };
  if (includePhone && user.role === 'customer' && row.phone) user.phone = row.phone;
  if (row.store_id) {
    user.store = {
      id: row.store_id,
      name: row.store_name,
      lat: Number(row.lat),
      lng: Number(row.lng),
      prep: row.prep_minutes,
      rel: Number(row.reliability),
      status: row.store_status,
      open: row.open
    };
  }
  return user;
}

const userQuery = `
  SELECT u.id, u.email, u.name, u.role, u.status, u.store_id, u.vehicle, u.phone, u.lat, u.lng,
         u.online, u.available, u.location_updated_at,
         s.name AS store_name, s.lat, s.lng, s.prep_minutes,
         s.reliability, s.status AS store_status, s.open
  FROM users u LEFT JOIN stores s ON s.id = u.store_id
`;

async function findSessionUser(request) {
  const token = getSessionToken(request);
  if (!token) return null;
  const result = await pool.query(
    `${userQuery}
     JOIN auth_sessions a ON a.user_id = u.id
     WHERE a.token_hash = $1 AND a.expires_at > NOW()`,
    [hashToken(token)]
  );
  return result.rows[0] ? publicUser(result.rows[0]) : null;
}

async function createSession(response, request, userId) {
  const token = crypto.randomBytes(32).toString('base64url');
  const expiresAt = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000);
  await pool.query(
    'INSERT INTO auth_sessions (token_hash, user_id, expires_at) VALUES ($1, $2, $3)',
    [hashToken(token), userId, expiresAt]
  );
  response.setHeader('Set-Cookie', `urban_session=${encodeURIComponent(token)}; ${cookieOptions(request, SESSION_DAYS * 24 * 60 * 60)}`);
}

async function hashPassword(password) {
  const salt = crypto.randomBytes(16);
  const hash = await scrypt(password, salt, 64);
  return `scrypt$${salt.toString('hex')}$${hash.toString('hex')}`;
}

async function verifyPassword(password, storedHash) {
  const [algorithm, saltHex, hashHex] = String(storedHash || '').split('$');
  if (algorithm !== 'scrypt' || !saltHex || !hashHex) return false;
  const expected = Buffer.from(hashHex, 'hex');
  const actual = await scrypt(password, Buffer.from(saltHex, 'hex'), expected.length);
  return actual.length === expected.length && crypto.timingSafeEqual(actual, expected);
}

async function createAccount(request, response) {
  const body = await readJson(request);
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const password = typeof body.password === 'string' ? body.password : '';
  const role = body.role;
  const shopName = typeof body.shopName === 'string' ? body.shopName.trim() : '';
  const vehicle = typeof body.vehicle === 'string' ? body.vehicle.trim() : '';
  if (body.phone !== undefined && body.phone !== null && typeof body.phone !== 'string') {
    throw httpError(400, 'Mobile number must be text.');
  }
  const phoneInput = typeof body.phone === 'string' ? body.phone.trim() : '';
  const phone = phoneInput.replace(/\D/g, '');
  if (!name || name.length > 100 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    throw httpError(400, 'Enter a name and a valid email address.');
  }
  if (password.length < 8 || password.length > 128) throw httpError(400, 'Password must be between 8 and 128 characters.');
  if (!['customer', 'store', 'rider'].includes(role)) throw httpError(400, 'Choose a valid account type.');
  if (role === 'store' && (!shopName || shopName.length > 120)) throw httpError(400, 'Enter your shop name.');
  if (phoneInput && (role !== 'customer' || !/^[6-9]\d{9}$/.test(phone))) {
    throw httpError(400, 'Enter a valid 10-digit Indian mobile number for a customer account.');
  }

  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    let storeId = null;
    let claimedSampleStore = false;
    if (role === 'store') {
      const sampleStore = await client.query(
        `SELECT id FROM stores
         WHERE id = ANY($1::text[]) AND LOWER(name) = LOWER($2)
         ORDER BY id LIMIT 1 FOR UPDATE`,
        [STORES.map(store => store.id), shopName]
      );
      const sampleOwner = sampleStore.rows[0]
        ? await client.query("SELECT id FROM users WHERE store_id = $1 AND role = 'store'", [sampleStore.rows[0].id])
        : { rows: [] };
      if (sampleStore.rows[0] && !sampleOwner.rows[0]) {
        storeId = sampleStore.rows[0].id;
        claimedSampleStore = true;
        await client.query("UPDATE stores SET status = 'pending', open = TRUE WHERE id = $1", [storeId]);
      } else {
        storeId = `S${crypto.randomUUID()}`;
        await client.query(
          `INSERT INTO stores (id, name, lat, lng, prep_minutes, reliability, status, open)
           VALUES ($1, $2, $3, $4, 15, 0.8, 'pending', TRUE)`,
          [storeId, shopName, 14.914 + Math.random() * 0.01, 78.006 + Math.random() * 0.01]
        );
      }
    }
    const status = role === 'rider' ? 'pending' : 'active';
    const inserted = await client.query(
      `INSERT INTO users (email, password_hash, name, role, status, store_id, vehicle, phone, lat, lng)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10) RETURNING id`,
      [email, await hashPassword(password), name, role, status, storeId, role === 'rider' ? (vehicle || 'Bike') : null,
        phone || null, role === 'rider' ? CENTER.lat : null, role === 'rider' ? CENTER.lng : null]
    );
    const actor = { id: inserted.rows[0].id, email, name, role };
    await audit(client, actor, 'account.created', 'user', inserted.rows[0].id, null, { email, name, role, status });
    if (storeId) {
      const store = await client.query('SELECT id, name, status, open FROM stores WHERE id = $1', [storeId]);
      await audit(client, actor, 'store.claimed', 'store', storeId, null, store.rows[0], { claimedSampleStore });
    }
    await client.query('COMMIT');
    await createSession(response, request, inserted.rows[0].id);
    const result = await pool.query(`${userQuery} WHERE u.id = $1`, [inserted.rows[0].id]);
    return json(response, 201, { user: publicUser(result.rows[0]) });
  } catch (error) {
    await client.query('ROLLBACK');
    if (error.code === '23505') throw httpError(409, 'An account with this email already exists. Log in instead.');
    throw error;
  } finally {
    client.release();
  }
}

async function login(request, response) {
  const body = await readJson(request);
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const password = typeof body.password === 'string' ? body.password : '';
  if (!email || password.length > 128) throw httpError(401, 'Email or password is incorrect.');
  const result = await pool.query('SELECT id, password_hash FROM users WHERE email = $1', [email]);
  if (!result.rows[0] || !(await verifyPassword(password, result.rows[0].password_hash))) {
    throw httpError(401, 'Email or password is incorrect.');
  }
  const userResult = await pool.query(`${userQuery} WHERE u.id = $1`, [result.rows[0].id]);
  const user = publicUser(userResult.rows[0]);
  await audit(pool, user, 'auth.login', 'user', user.id, null, { email: user.email, role: user.role });
  await createSession(response, request, result.rows[0].id);
  return json(response, 200, { user });
}

let firebaseAdminAuth;
let firebaseAdminMessaging;

function firebaseMessaging() {
  if (firebaseAdminMessaging) return firebaseAdminMessaging;
  const credentialPath = process.env.FIREBASE_SERVICE_ACCOUNT_PATH || process.env.GOOGLE_APPLICATION_CREDENTIALS;
  const options = credentialPath
    ? { credential: cert(JSON.parse(fs.readFileSync(path.resolve(credentialPath), 'utf8'))) }
    : { credential: applicationDefault() };
  const existingApps = require('firebase-admin/app').getApps();
  if (!existingApps.length) initializeFirebaseAdminApp(options);
  firebaseAdminMessaging = getFirebaseMessaging();
  return firebaseAdminMessaging;
}

function firebaseAuth() {
  if (firebaseAdminAuth) return firebaseAdminAuth;

  const credentialPath = process.env.FIREBASE_SERVICE_ACCOUNT_PATH || process.env.GOOGLE_APPLICATION_CREDENTIALS;
  const options = credentialPath
    ? { credential: cert(JSON.parse(fs.readFileSync(path.resolve(credentialPath), 'utf8'))) }
    : { credential: applicationDefault() };
  initializeFirebaseAdminApp(options);
  firebaseAdminAuth = getFirebaseAuth();
  return firebaseAdminAuth;
}

async function googleLogin(request, response) {
  const body = await readJson(request);
  const idToken = typeof body.idToken === 'string' ? body.idToken : '';
  if (!idToken) throw httpError(400, 'A Google sign-in token is required.');

  let decoded;
  try {
    decoded = await firebaseAuth().verifyIdToken(idToken);
  } catch {
    throw httpError(401, 'Google sign-in could not be verified.');
  }

  if (!decoded.email || decoded.email_verified !== true) {
    throw httpError(401, 'A verified Google email address is required.');
  }

  const email = decoded.email.trim().toLowerCase();
  const name = typeof decoded.name === 'string' && decoded.name.trim()
    ? decoded.name.trim().slice(0, 100)
    : email.split('@')[0];
  const existing = await pool.query(
    'SELECT id, firebase_uid, email FROM users WHERE firebase_uid = $1 OR email = $2 LIMIT 1',
    [decoded.uid, email]
  );

  let userId;
  if (existing.rows[0]) {
    if (existing.rows[0].firebase_uid && existing.rows[0].firebase_uid !== decoded.uid) {
      throw httpError(409, 'This Google account is already linked to another Urban account.');
    }
    userId = existing.rows[0].id;
    await pool.query(
      'UPDATE users SET firebase_uid = COALESCE(firebase_uid, $1), name = CASE WHEN name IS NULL OR name = \'\' THEN $2 ELSE name END WHERE id = $3',
      [decoded.uid, name, userId]
    );
  } else {
    const inserted = await pool.query(
      `INSERT INTO users (email, password_hash, name, role, status, firebase_uid)
       VALUES ($1, NULL, $2, 'customer', 'active', $3) RETURNING id`,
      [email, name, decoded.uid]
    );
    userId = inserted.rows[0].id;
  }

  const userResult = await pool.query(`${userQuery} WHERE u.id = $1`, [userId]);
  const user = publicUser(userResult.rows[0]);
  await audit(pool, user, 'auth.google.login', 'user', user.id, null, { email: user.email, role: user.role });
  await createSession(response, request, userId);
  return json(response, 200, { user });
}

function distanceKm(lat1, lng1, lat2, lng2) {
  const radians = value => value * Math.PI / 180;
  const a = Math.sin(radians(lat2 - lat1) / 2) ** 2
    + Math.cos(radians(lat1)) * Math.cos(radians(lat2)) * Math.sin(radians(lng2 - lng1) / 2) ** 2;
  return 2 * 6371.0088 * Math.asin(Math.sqrt(a));
}

function peakAndDemandIncentive(now = new Date()) {
  const hour = now.getHours();
  const peak = (hour >= 7 && hour < 10) || (hour >= 18 && hour < 22);
  return { peak, amount: peak ? 15 : 0 };
}

function calculatePayout(order, distanceKmValue, now = new Date(), demandCount = 0) {
  const peak = peakAndDemandIncentive(now);
  const waitingMinutes = order.waiting_started_at
    ? Math.max(0, Math.floor((now.getTime() - new Date(order.waiting_started_at).getTime()) / 60000) - 5)
    : 0;
  const heavyCharge = order.heavy_order ? 20 : 0;
  const demandCharge = demandCount >= 5 ? 10 : 0;
  const waitingCharge = waitingMinutes * 2;
  const incentive = peak.amount + demandCharge + Number(order.incentive || 0);
  const total = Math.max(25, 10 + (Math.max(0, distanceKmValue) * 5) + heavyCharge + incentive + waitingCharge);
  return {
    payout: Math.round(total * 100) / 100,
    incentive: Math.round(incentive * 100) / 100,
    waitingCharge,
    heavyCharge,
    peak: peak.peak,
    demandCharge
  };
}

async function assignmentSnapshot(client, order, now = new Date()) {
  const store = await client.query('SELECT lat, lng FROM stores WHERE id = $1', [order.store_id]);
  const distance = distanceKm(
    Number(store.rows[0].lat),
    Number(store.rows[0].lng),
    CENTER.lat,
    CENTER.lng
  );
  const demand = await client.query(
    `SELECT COUNT(*)::int AS count FROM orders
     WHERE status = 'ready_for_pickup' AND rider_user_id IS NULL`
  );
  const calculation = calculatePayout(order, distance, now, demand.rows[0].count);
  return {
    distance,
    eta: Math.max(12, Math.ceil(distance * 4 + 8)),
    ...calculation
  };
}

async function broadcastOrder(client, order, now = new Date()) {
  const snapshot = await assignmentSnapshot(client, order, now);
  const pickup = await client.query('SELECT lat, lng FROM stores WHERE id = $1', [order.store_id]);
  const pickupLat = Number(pickup.rows[0].lat);
  const pickupLng = Number(pickup.rows[0].lng);
  const broadcastAt = now.toISOString();
  const deadline = new Date(now.getTime() + 15_000).toISOString();
  await client.query(
    `UPDATE orders SET
       pickup_lat = (SELECT lat FROM stores WHERE id = $2),
       pickup_lng = (SELECT lng FROM stores WHERE id = $2),
       delivery_lat = $3, delivery_lng = $4,
       delivery_distance_km = $5, estimated_minutes = $6,
       payout = $7, incentive = $8, heavy_order = $9,
       assignment_status = 'broadcasting',
       assignment_broadcast_at = COALESCE(assignment_broadcast_at, $10::timestamptz),
       assignment_deadline = $11::timestamptz,
       waiting_started_at = COALESCE(waiting_started_at, $10::timestamptz)
     WHERE id = $1`,
    [order.id, order.store_id, CENTER.lat, CENTER.lng, snapshot.distance, snapshot.eta,
      snapshot.payout, snapshot.incentive, order.heavy_order, broadcastAt, deadline]
  );
  const radius = Number(order.assignment_radius_km || 5);
  const riders = await client.query(
    `SELECT id, email, fcm_token, lat, lng
     FROM users
     WHERE role = 'rider' AND status = 'approved'
       AND online = TRUE AND available = TRUE
       AND lat IS NOT NULL AND lng IS NOT NULL
       AND location_updated_at >= NOW() - INTERVAL '90 seconds'
       AND NOT (id = ANY($1::bigint[]))
       AND (6371 * acos(
         cos(radians($2)) * cos(radians(lat)) *
         cos(radians(lng) - radians($3)) +
         sin(radians($2)) * sin(radians(lat))
       )) <= $4`,
    [order.rejected_rider_ids || [], pickupLat, pickupLng, radius]
  );
  const tokens = riders.rows.map(rider => rider.fcm_token).filter(Boolean);
  if (tokens.length) {
    try {
      await firebaseMessaging().sendEachForMulticast({
        tokens,
        notification: {
          title: `New delivery request - ${snapshot.payout.toLocaleString('en-IN', { style: 'currency', currency: 'INR' })}`,
          body: `${snapshot.distance.toFixed(1)} km pickup • ${snapshot.eta} min estimated`
        },
        data: { orderId: String(order.id), payout: String(snapshot.payout), radius: String(radius) }
      });
    } catch (error) {
      console.error('FCM rider broadcast failed:', error.message);
    }
  }
}

function orderSnapshot(order) {
  return {
    id: Number(order.id),
    customerEmail: order.customer_email,
    storeId: order.store_id,
    riderEmail: order.rider_email || null,
    status: order.status,
    items: order.items,
    total: Number(order.total),
    commission: Number(order.commission || 0)
  };
}

async function audit(client, actor, action, entityType, entityId, beforeState, afterState, details = {}, requestId = crypto.randomUUID()) {
  await client.query(
    `INSERT INTO audit_events
       (request_id, actor_user_id, actor_email, actor_name, actor_role, action, entity_type, entity_id, before_state, after_state, details)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9::jsonb, $10::jsonb, $11::jsonb)`,
    [
      requestId, actor.id || null, actor.email || null, actor.name || null, actor.role || null,
      action, entityType, String(entityId),
      beforeState === null ? null : JSON.stringify(beforeState),
      afterState === null ? null : JSON.stringify(afterState),
      JSON.stringify(details)
    ]
  );
}

async function requireUser(request) {
  const user = await findSessionUser(request);
  if (!user) throw httpError(401, 'Please sign in to continue.');
  return user;
}

function requireRole(user, roles) {
  if (!roles.includes(user.role)) throw httpError(403, 'You do not have permission to perform this action.');
}

function positiveInt(value, label) {
  const number = Number(value);
  if (!Number.isInteger(number) || number < 1) throw httpError(400, `Invalid ${label}.`);
  return number;
}

async function loadInventory(client, storeId, variantIds) {
  const result = await client.query(
    `SELECT variant_id, price, stock, reserved
     FROM inventory WHERE store_id = $1 AND variant_id = ANY($2::text[])`,
    [storeId, variantIds]
  );
  return new Map(result.rows.map(row => [row.variant_id, row]));
}

async function rankedStores(client, items, excluded = []) {
  const variants = Object.keys(items);
  const result = await client.query(
    `SELECT id, name, lat, lng, prep_minutes, reliability
     FROM stores
     WHERE status = 'approved' AND open = TRUE AND NOT (id = ANY($1::text[]))
       AND EXISTS (SELECT 1 FROM users owner WHERE owner.store_id = stores.id AND owner.role = 'store')`,
    [excluded]
  );
  const ranked = [];
  for (const store of result.rows) {
    const distance = distanceKm(Number(store.lat), Number(store.lng), CENTER.lat, CENTER.lng);
    if (distance > RADIUS_KM) continue;
    const inventory = await loadInventory(client, store.id, variants);
    let subtotal = 0;
    let headroom = Infinity;
    let complete = true;
    for (const [variantId, quantity] of Object.entries(items)) {
      const row = inventory.get(variantId);
      if (!row || Number(row.stock) - Number(row.reserved) < quantity) {
        complete = false;
        break;
      }
      subtotal += Number(row.price) * quantity;
      headroom = Math.min(headroom, (Number(row.stock) - Number(row.reserved)) / quantity);
    }
    if (!complete) continue;
    const availability = Math.min(1, Math.max(0, (headroom - 1) / 3));
    const proximity = Math.max(0, 1 - distance / RADIUS_KM);
    const preparation = Math.max(0, 1 - Number(store.prep_minutes) / 60);
    ranked.push({
      store,
      distance,
      subtotal,
      score: WEIGHTS.availability * availability
        + WEIGHTS.distance * proximity
        + WEIGHTS.preparation * preparation
        + WEIGHTS.reliability * Number(store.reliability)
    });
  }
  return ranked.sort((a, b) => b.score - a.score || a.distance - b.distance);
}

async function reserveItems(client, storeId, items) {
  await client.query('SAVEPOINT candidate_reservation');
  for (const [variantId, quantity] of Object.entries(items)) {
    const result = await client.query(
      `UPDATE inventory SET reserved = reserved + $3
       WHERE store_id = $1 AND variant_id = $2 AND stock - reserved >= $3
       RETURNING price`,
      [storeId, variantId, quantity]
    );
    if (!result.rows[0]) {
      await client.query('ROLLBACK TO SAVEPOINT candidate_reservation');
      await client.query('RELEASE SAVEPOINT candidate_reservation');
      return false;
    }
  }
  await client.query('RELEASE SAVEPOINT candidate_reservation');
  return true;
}

async function releaseItems(client, storeId, items) {
  for (const [variantId, quantity] of Object.entries(items)) {
    await client.query(
      `UPDATE inventory SET reserved = reserved - $3
       WHERE store_id = $1 AND variant_id = $2 AND reserved >= $3`,
      [storeId, variantId, quantity]
    );
  }
}

async function setOrderStatus(client, order, user, status, note = '') {
  const history = Array.isArray(order.history) ? order.history : [];
  history.push([status, note]);
  await client.query('UPDATE orders SET status = $2, history = $3::jsonb WHERE id = $1', [order.id, status, JSON.stringify(history)]);
  await client.query(
    `INSERT INTO order_status_history (order_id, actor_user_id, from_status, to_status, note)
     VALUES ($1, $2, $3, $4, $5)`,
    [order.id, user.id, order.status, status, note]
  );
}

async function getOrderForUpdate(client, value) {
  const id = positiveInt(value, 'order number');
  const result = await client.query('SELECT * FROM orders WHERE id = $1 FOR UPDATE', [id]);
  if (!result.rows[0]) throw httpError(404, 'Order not found.');
  return result.rows[0];
}

async function advanceAssignmentSearch() {
  const now = new Date();
  const result = await pool.query(
    `SELECT * FROM orders
     WHERE status = 'ready_for_pickup'
       AND rider_user_id IS NULL
       AND assignment_status = 'broadcasting'
       AND assignment_deadline <= $1
     FOR UPDATE`,
    [now]
  );
  for (const order of result.rows) {
    const attempt = Number(order.assignment_attempt || 0) + 1;
    const radius = ASSIGNMENT_RADII_KM[Math.min(attempt, ASSIGNMENT_RADII_KM.length - 1)];
    const extraIncentive = attempt >= 2 ? 10 : attempt >= 1 ? 5 : 0;
    await pool.query(
      `UPDATE orders SET
         assignment_attempt = $2,
         assignment_radius_km = $3,
         assignment_deadline = $4::timestamptz,
         incentive = GREATEST(incentive, $5),
         assignment_status = 'broadcasting'
       WHERE id = $1`,
      [order.id, attempt, radius, new Date(now.getTime() + 15_000), extraIncentive]
    );
    const updated = (await pool.query('SELECT * FROM orders WHERE id = $1', [order.id])).rows[0];
    await broadcastOrder(pool, updated, now);
  }
}

async function refreshWaitingPayouts() {
  const result = await pool.query(
    `SELECT * FROM orders
     WHERE status = 'ready_for_pickup'
       AND rider_user_id IS NULL
       AND waiting_started_at <= NOW() - INTERVAL '5 minutes'`
  );
  for (const order of result.rows) {
    const snapshot = await assignmentSnapshot(pool, order);
    await pool.query('UPDATE orders SET payout = $2, incentive = $3 WHERE id = $1',
      [order.id, snapshot.payout, snapshot.incentive]);
  }
}

async function placeOrder(client, user, body, requestId) {
  requireRole(user, ['customer']);
  await client.query('SELECT id FROM users WHERE id = $1 FOR UPDATE', [user.id]);
  const normalized = await normalizeCart(client, body.items, false);

  const ranked = await rankedStores(client, normalized);
  let selected = null;
  for (const candidate of ranked) {
    if (await reserveItems(client, candidate.store.id, normalized)) {
      selected = candidate;
      break;
    }
  }
  if (!selected) throw httpError(409, 'No nearby store can fulfil the current cart. Refresh and try again.');

  const pickCode = String(crypto.randomInt(0, 10000)).padStart(4, '0');
  const deliveryCode = String(crypto.randomInt(0, 10000)).padStart(4, '0');
  const history = [['store_pending', 'Placed']];
  const inserted = await client.query(
    `INSERT INTO orders
       (customer_email, customer_user_id, store_id, status, items, total, pickup_code, delivery_code, history)
     VALUES ($1, $2, $3, 'store_pending', $4::jsonb, $5, $6, $7, $8::jsonb)
     RETURNING *`,
    [user.email, user.id, selected.store.id, JSON.stringify(normalized), selected.subtotal, pickCode, deliveryCode, JSON.stringify(history)]
  );
  const order = inserted.rows[0];
  for (const [variantId, quantity] of Object.entries(normalized)) {
    const inventory = await client.query(
      'SELECT price FROM inventory WHERE store_id = $1 AND variant_id = $2',
      [selected.store.id, variantId]
    );
    await client.query(
      'INSERT INTO order_items (order_id, variant_id, quantity, unit_price) VALUES ($1, $2, $3, $4)',
      [order.id, variantId, quantity, inventory.rows[0].price]
    );
  }
  await client.query(
    `INSERT INTO order_status_history (order_id, actor_user_id, from_status, to_status, note)
     VALUES ($1, $2, NULL, 'store_pending', 'Placed')`,
    [order.id, user.id]
  );
  const oldCart = await readCart(client, user.id, true);
  await client.query('DELETE FROM shopping_cart_items WHERE user_id = $1', [user.id]);
  await client.query(
    `INSERT INTO shopping_carts (user_id) VALUES ($1)
     ON CONFLICT (user_id) DO UPDATE SET updated_at = NOW()`,
    [user.id]
  );
  if (Object.keys(oldCart).length) {
    await audit(client, user, 'cart.ordered', 'cart', user.id, oldCart, {}, { orderId: Number(order.id) }, requestId);
  }
  await audit(client, user, 'order.placed', 'order', order.id, null, orderSnapshot(order), {}, requestId);
  return { id: Number(order.id), total: Number(order.total) };
}

async function normalizeCart(client, items, allowEmpty) {
  if (!items || typeof items !== 'object' || Array.isArray(items) || Object.keys(items).length > 20) {
    throw httpError(400, 'Cart contains an invalid product or quantity.');
  }
  const normalized = {};
  for (const [variantId, quantity] of Object.entries(items)) {
    const count = Number(quantity);
    if (!/^[a-zA-Z0-9_-]{1,60}$/.test(variantId) || !Number.isInteger(count) || count < (allowEmpty ? 0 : 1) || count > 50) {
      throw httpError(400, 'Cart contains an invalid product or quantity.');
    }
    if (count > 0) normalized[variantId] = count;
  }
  if (!allowEmpty && !Object.keys(normalized).length) throw httpError(400, 'Add at least one valid product to your cart.');
  if (Object.keys(normalized).length) {
    const variants = await client.query(
      'SELECT variant_id FROM product_variants WHERE variant_id = ANY($1::text[])',
      [Object.keys(normalized)]
    );
    if (variants.rowCount !== Object.keys(normalized).length) throw httpError(400, 'Cart contains an unknown product.');
  }
  return normalized;
}

async function readCart(client, userId, lock = false) {
  const result = await client.query(
    `SELECT variant_id, quantity FROM shopping_cart_items
     WHERE user_id = $1${lock ? ' FOR UPDATE' : ''}`,
    [userId]
  );
  return Object.fromEntries(result.rows.map(row => [row.variant_id, Number(row.quantity)]));
}

async function updateCart(user, body, requestId) {
  requireRole(user, ['customer']);
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    await client.query('SELECT id FROM users WHERE id = $1 FOR UPDATE', [user.id]);
    const before = await readCart(client, user.id, true);
    const items = await normalizeCart(client, body.items, true);
    await client.query(
      `INSERT INTO shopping_carts (user_id) VALUES ($1)
       ON CONFLICT (user_id) DO UPDATE SET updated_at = NOW()`,
      [user.id]
    );
    await client.query('DELETE FROM shopping_cart_items WHERE user_id = $1', [user.id]);
    for (const [variantId, quantity] of Object.entries(items)) {
      await client.query(
        'INSERT INTO shopping_cart_items (user_id, variant_id, quantity) VALUES ($1, $2, $3)',
        [user.id, variantId, quantity]
      );
    }
    await audit(client, user, 'cart.updated', 'cart', user.id, before, items, {}, requestId);
    await client.query('COMMIT');
    return { items };
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
}

async function mutate(client, user, action, body, requestId) {
  if (action === 'place-order') return placeOrder(client, user, body, requestId);

  if (action === 'rider-presence') {
    requireRole(user, ['rider']);
    const lat = Number(body.lat);
    const lng = Number(body.lng);
    if (!Number.isFinite(lat) || lat < -90 || lat > 90 || !Number.isFinite(lng) || lng < -180 || lng > 180) {
      throw httpError(400, 'A valid GPS location is required.');
    }
    await client.query(
      `UPDATE users SET lat = $2, lng = $3, online = TRUE, available = TRUE,
         location_updated_at = NOW(), fcm_token = COALESCE($4, fcm_token)
       WHERE id = $1`,
      [user.id, lat, lng, typeof body.fcmToken === 'string' ? body.fcmToken : null]
    );
    return { ok: true };
  }

  if (action === 'rider-offline') {
    requireRole(user, ['rider']);
    await client.query('UPDATE users SET online = FALSE, available = FALSE WHERE id = $1', [user.id]);
    return { ok: true };
  }

  if (action === 'rider-unavailable') {
    requireRole(user, ['rider']);
    await client.query('UPDATE users SET available = FALSE WHERE id = $1', [user.id]);
    return { ok: true };
  }

  if (action === 'rider-available') {
    requireRole(user, ['rider']);
    await client.query('UPDATE users SET available = TRUE, online = TRUE, location_updated_at = NOW() WHERE id = $1', [user.id]);
    return { ok: true };
  }

  if (action === 'approve-store' || action === 'suspend-store' || action === 'toggle-store') {
    requireRole(user, action === 'toggle-store' ? ['store', 'admin'] : ['admin']);
    const storeId = String(body.storeId || '');
    if (!storeId) throw httpError(400, 'Store is required.');
    const result = await client.query('SELECT * FROM stores WHERE id = $1 FOR UPDATE', [storeId]);
    const store = result.rows[0];
    if (!store) throw httpError(404, 'Store not found.');
    if (action === 'approve-store') {
      const owner = await client.query("SELECT id FROM users WHERE store_id = $1 AND role = 'store'", [storeId]);
      if (!owner.rows[0]) throw httpError(409, 'A store owner must register before this store can be approved.');
    }
    if (action === 'toggle-store' && user.role === 'store' && user.storeId !== store.id) {
      throw httpError(403, 'You can only change your own store.');
    }
    const before = { id: store.id, status: store.status, open: store.open };
    if (action === 'approve-store') await client.query("UPDATE stores SET status = 'approved' WHERE id = $1", [storeId]);
    if (action === 'suspend-store') await client.query("UPDATE stores SET status = 'suspended' WHERE id = $1", [storeId]);
    if (action === 'toggle-store') await client.query('UPDATE stores SET open = NOT open WHERE id = $1', [storeId]);
    const updated = await client.query('SELECT id, status, open FROM stores WHERE id = $1', [storeId]);
    await audit(client, user, action, 'store', storeId, before, updated.rows[0], {}, requestId);
    return { message: 'Store updated.' };
  }

  if (action === 'approve-rider') {
    requireRole(user, ['admin']);
    const email = String(body.email || '').trim().toLowerCase();
    const result = await client.query(
      `SELECT id, email, name, status FROM users
       WHERE email = $1 AND role = 'rider' FOR UPDATE`,
      [email]
    );
    if (!result.rows[0]) throw httpError(404, 'Rider not found.');
    if (result.rows[0].status === 'approved') throw httpError(409, 'Rider is already approved.');
    const before = result.rows[0];
    const updated = await client.query(
      `UPDATE users SET status = 'approved'
       WHERE id = $1 RETURNING id, email, name, status`,
      [before.id]
    );
    await audit(client, user, action, 'user', before.id, before, updated.rows[0], {}, requestId);
    return { message: `${updated.rows[0].name} approved.` };
  }

  if (action === 'accept-rider-order') {
    requireRole(user, ['rider']);
    const order = await getOrderForUpdate(client, body.orderId);
    if (order.status !== 'ready_for_pickup' || order.rider_user_id) {
      throw httpError(409, 'This request has already been assigned.');
    }
    const riderLocation = await client.query('SELECT lat, lng FROM users WHERE id = $1', [user.id]);
    const riderDistance = riderLocation.rows[0]?.lat == null
      ? 0
      : distanceKm(Number(riderLocation.rows[0].lat), Number(riderLocation.rows[0].lng),
        Number(order.pickup_lat), Number(order.pickup_lng));
    if (riderDistance > Number(order.assignment_radius_km || 2)) {
      throw httpError(409, 'This request is outside your current search radius.');
    }
    if ((order.rejected_rider_ids || []).map(Number).includes(Number(user.id))) {
      throw httpError(409, 'You rejected this request.');
    }
    const accepted = await client.query(
      `UPDATE orders SET rider_email = $2, rider_user_id = $3,
         status = 'rider_assigned', assignment_status = 'assigned'
       WHERE id = $1 AND status = 'ready_for_pickup' AND rider_user_id IS NULL
         AND NOT ($3 = ANY(rejected_rider_ids))
       RETURNING *`,
      [order.id, user.email, user.id]
    );
    if (!accepted.rows[0]) throw httpError(409, 'Another rider confirmed this request first.');
    await client.query('UPDATE users SET available = FALSE WHERE id = $1', [user.id]);
    await client.query(
      `INSERT INTO order_status_history (order_id, actor_user_id, from_status, to_status, note)
       VALUES ($1, $2, $3, 'rider_assigned', 'Accepted from live rider broadcast')`,
      [order.id, user.id, order.status]
    );
    const after = { ...orderSnapshot(order), riderEmail: user.email, status: 'rider_assigned' };
    await audit(client, user, action, 'order', order.id, orderSnapshot(order), after,
      { payout: Number(accepted.rows[0].payout || 0), radiusKm: accepted.rows[0].assignment_radius_km },
      requestId);
    return { message: 'Order assigned to you. Navigate to the pickup location.' };
  }

  if (action === 'reject-rider-order') {
    requireRole(user, ['rider']);
    const order = await getOrderForUpdate(client, body.orderId);
    if (order.status !== 'ready_for_pickup' || order.rider_user_id) {
      throw httpError(409, 'This request is no longer available.');
    }
    await client.query(
      `UPDATE orders SET rejected_rider_ids = array_append(rejected_rider_ids, $2)
       WHERE id = $1 AND NOT ($2 = ANY(rejected_rider_ids))`,
      [order.id, user.id]
    );
    await audit(client, user, action, 'order', order.id, orderSnapshot(order), orderSnapshot(order),
      { rejectedBy: user.email }, requestId);
    return { message: 'Request rejected. It remains available to other riders.' };
  }

  if (action === 'update-stock' || action === 'update-price' || action === 'add-stock') {
    requireRole(user, ['store']);
    const storeId = user.storeId;
    if (!storeId) throw httpError(403, 'This account has no store.');
    const variantId = String(body.variantId || '');
    const variant = await client.query(
      `SELECT v.variant_id FROM product_variants v WHERE v.variant_id = $1`,
      [variantId]
    );
    if (!variant.rows[0]) throw httpError(404, 'Product variant not found.');
    if (action === 'add-stock') {
      const price = Number(body.price);
      const stock = Number(body.stock);
      if (!Number.isFinite(price) || price <= 0 || !Number.isInteger(stock) || stock < 0) {
        throw httpError(400, 'Enter a valid price and non-negative stock quantity.');
      }
      const inserted = await client.query(
        `INSERT INTO inventory (store_id, variant_id, price, stock, reserved)
         VALUES ($1, $2, $3, $4, 0) ON CONFLICT (store_id, variant_id) DO NOTHING RETURNING variant_id`,
        [storeId, variantId, price, stock]
      );
      if (!inserted.rowCount) throw httpError(409, 'This product is already in your inventory.');
      await audit(client, user, action, 'inventory', `${storeId}|${variantId}`, null, { storeId, variantId, price, stock, reserved: 0 }, {}, requestId);
      return { message: 'Product added to your store.' };
    }
    const current = await client.query(
      'SELECT price, stock, reserved FROM inventory WHERE store_id = $1 AND variant_id = $2 FOR UPDATE',
      [storeId, variantId]
    );
    if (!current.rows[0]) throw httpError(404, 'This product is not in your inventory.');
    const before = {
      storeId, variantId,
      price: Number(current.rows[0].price),
      stock: Number(current.rows[0].stock),
      reserved: Number(current.rows[0].reserved)
    };
    if (action === 'update-price') {
      const price = Number(body.price);
      if (!Number.isFinite(price) || price <= 0) throw httpError(400, 'Price must be greater than zero.');
      await client.query('UPDATE inventory SET price = $3 WHERE store_id = $1 AND variant_id = $2', [storeId, variantId, price]);
      await audit(client, user, action, 'inventory', `${storeId}|${variantId}`, before, { ...before, price }, {}, requestId);
    } else {
      const stock = Number(body.stock);
      if (!Number.isInteger(stock) || stock < before.reserved) {
        throw httpError(400, `Stock cannot be lower than ${before.reserved} reserved items.`);
      }
      await client.query('UPDATE inventory SET stock = $3 WHERE store_id = $1 AND variant_id = $2', [storeId, variantId, stock]);
      await audit(client, user, action, 'inventory', `${storeId}|${variantId}`, before, { ...before, stock }, {}, requestId);
    }
    return { message: 'Inventory updated.' };
  }

  if (action === 'accept-order' || action === 'reject-order' || action === 'start-preparing' || action === 'mark-ready'
    || action === 'cancel-order' || action === 'confirm-pickup' || action === 'start-delivery' || action === 'complete-delivery') {
    const order = await getOrderForUpdate(client, body.orderId);
    const before = orderSnapshot(order);
    const items = typeof order.items === 'string' ? JSON.parse(order.items) : order.items;

    if (action === 'accept-order' || action === 'reject-order' || action === 'start-preparing' || action === 'mark-ready') {
      requireRole(user, ['store']);
      if (user.storeId !== order.store_id) throw httpError(403, 'This order belongs to another store.');
      const expected = {
        'accept-order': ['store_pending', 'accepted'],
        'reject-order': ['store_pending', 'cancelled'],
        'start-preparing': ['accepted', 'preparing'],
        'mark-ready': ['preparing', 'ready_for_pickup']
      }[action];
      if (order.status !== expected[0]) throw httpError(409, 'This order has already changed. Refresh and try again.');
      if (action === 'reject-order') {
        await releaseItems(client, order.store_id, items);
        const tried = [...new Set([...(order.tried_stores || []), order.store_id])];
        const candidates = await rankedStores(client, items, tried);
        let next = null;
        for (const candidate of candidates) {
          if (candidate.subtotal <= Number(order.total) * (1 + PRICE_TOLERANCE)
            && await reserveItems(client, candidate.store.id, items)) {
            next = candidate;
            break;
          }
        }
        if (next) {
          await client.query(
            'UPDATE orders SET store_id = $2, total = $3, tried_stores = $4 WHERE id = $1',
            [order.id, next.store.id, next.subtotal, tried]
          );
          await setOrderStatus(client, order, user, 'store_pending', 'Re-routed to another store');
          await audit(client, user, action, 'order', order.id, before, {
            ...before, storeId: next.store.id, total: next.subtotal, status: 'store_pending'
          }, { rejectedStoreId: order.store_id }, requestId);
          return { message: 'Order re-routed to another store.' };
        }
        await setOrderStatus(client, order, user, 'cancelled', 'No other store could fulfil it');
        await audit(client, user, action, 'order', order.id, before, { ...before, status: 'cancelled' }, {}, requestId);
        return { message: 'Order cancelled; reserved stock was released.' };
      }
      const nextStatus = expected[1];
      await setOrderStatus(client, order, user, nextStatus);
      if (action === 'mark-ready') {
        const itemQuantity = Object.values(items).reduce((sum, quantity) => sum + Number(quantity), 0);
        const updatedOrder = {
          ...order,
          heavy_order: itemQuantity >= 5,
          assignment_attempt: 0,
          assignment_radius_km: 5,
          rejected_rider_ids: [],
          incentive: 0
        };
        await client.query(
          `UPDATE orders SET heavy_order = $2, assignment_attempt = 0,
             assignment_radius_km = 5, rejected_rider_ids = '{}',
             incentive = 0, assignment_status = 'broadcasting'
           WHERE id = $1`,
          [order.id, updatedOrder.heavy_order]
        );
        await broadcastOrder(client, updatedOrder);
      }
      await audit(client, user, action, 'order', order.id, before, { ...before, status: nextStatus }, {}, requestId);
      return { message: 'Order status updated.' };
    }

    if (action === 'cancel-order') {
      requireRole(user, ['customer']);
      if (Number(order.customer_user_id) !== user.id) throw httpError(403, 'This order belongs to another customer.');
      if (!['store_pending', 'accepted'].includes(order.status)) throw httpError(409, 'This order can no longer be cancelled.');
      await releaseItems(client, order.store_id, items);
      await setOrderStatus(client, order, user, 'cancelled', 'Cancelled by customer');
      await audit(client, user, action, 'order', order.id, before, { ...before, status: 'cancelled' }, {}, requestId);
      return { message: 'Order cancelled and reserved stock released.' };
    }

    requireRole(user, ['rider']);
    if (Number(order.rider_user_id) !== user.id) throw httpError(403, 'This delivery is assigned to another rider.');
    if (action === 'confirm-pickup') {
      if (order.status !== 'rider_assigned') throw httpError(409, 'This order is not awaiting pickup.');
      if (String(body.code || '') !== order.pickup_code) throw httpError(400, 'Pickup code is incorrect.');
      await setOrderStatus(client, order, user, 'picked_up');
      await audit(client, user, action, 'order', order.id, before, { ...before, status: 'picked_up' }, {}, requestId);
      return { message: 'Pickup confirmed.' };
    }
    if (action === 'start-delivery') {
      if (order.status !== 'picked_up') throw httpError(409, 'Confirm pickup before starting delivery.');
      await setOrderStatus(client, order, user, 'out_for_delivery');
      await audit(client, user, action, 'order', order.id, before, { ...before, status: 'out_for_delivery' }, {}, requestId);
      return { message: 'Delivery started.' };
    }
    if (order.status !== 'out_for_delivery') throw httpError(409, 'This order is not out for delivery.');
    if (String(body.code || '') !== order.delivery_code) throw httpError(400, 'Delivery code is incorrect.');
    for (const [variantId, quantity] of Object.entries(items)) {
      const updated = await client.query(
        `UPDATE inventory SET stock = stock - $3, reserved = reserved - $3
         WHERE store_id = $1 AND variant_id = $2 AND stock >= $3 AND reserved >= $3`,
        [order.store_id, variantId, quantity]
      );
      if (!updated.rowCount) throw httpError(409, 'Reserved inventory is inconsistent; contact an administrator.');
    }
    const commission = Number(order.total) * COMMISSION_RATE;
    await client.query('UPDATE orders SET commission = $2 WHERE id = $1', [order.id, commission]);
    await setOrderStatus(client, order, user, 'delivered');
    await audit(client, user, action, 'order', order.id, before, {
      ...before, status: 'delivered', commission
    }, {}, requestId);
    return { message: 'Delivery completed; stock and commission recorded.' };
  }

  throw httpError(404, 'Unknown action.');
}

async function runMutation(request, response, user, action, body, requestId) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const result = await mutate(client, user, action, body, requestId);
    await client.query('COMMIT');
    return json(response, 200, { ok: true, ...result });
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
}

function publicOrder(row, user) {
  const order = {
    id: Number(row.id),
    store: row.store_id,
    items: typeof row.items === 'string' ? JSON.parse(row.items) : row.items,
    total: Number(row.total),
    status: row.status,
    hist: Array.isArray(row.history) ? row.history : [],
    tried: row.tried_stores || [],
    comm: Number(row.commission || 0),
    pickupLat: row.pickup_lat == null ? null : Number(row.pickup_lat),
    pickupLng: row.pickup_lng == null ? null : Number(row.pickup_lng),
    deliveryLat: row.delivery_lat == null ? null : Number(row.delivery_lat),
    deliveryLng: row.delivery_lng == null ? null : Number(row.delivery_lng),
    distanceKm: row.delivery_distance_km == null ? null : Number(row.delivery_distance_km),
    etaMinutes: row.estimated_minutes == null ? null : Number(row.estimated_minutes),
    payout: row.payout == null ? null : Number(row.payout),
    incentive: Number(row.incentive || 0),
    heavy: Boolean(row.heavy_order),
    searchRadiusKm: Number(row.assignment_radius_km || 0),
    broadcastAt: row.assignment_broadcast_at ? new Date(row.assignment_broadcast_at).toISOString() : null,
    assignmentDeadline: row.assignment_deadline ? new Date(row.assignment_deadline).toISOString() : null,
    assignmentAttempt: Number(row.assignment_attempt || 0),
    assignmentStatus: row.assignment_status || null,
    rejectedByMe: Array.isArray(row.rejected_rider_ids)
      ? row.rejected_rider_ids.map(Number).includes(Number(user?.id))
      : false,
    createdAt: row.created_at ? new Date(row.created_at).toISOString() : null
  };
  if (user && user.role === 'customer' && Number(row.customer_user_id) === user.id) order.cust = row.customer_email;
  if (user && (user.role === 'admin' || (user.role === 'rider' && Number(row.rider_user_id) === user.id))) {
    order.rider = row.rider_email || null;
  }
  if (user && user.role === 'customer' && Number(row.customer_user_id) === user.id) order.drop = row.delivery_code;
  if (user && user.role === 'store' && user.storeId === row.store_id) order.pick = row.pickup_code;
  return order;
}

async function loadState(user) {
  const [storeRows, productRows, variantRows, inventoryRows] = await Promise.all([
    pool.query(`SELECT id, name, lat, lng, prep_minutes, reliability, status, open FROM stores ORDER BY name`),
    pool.query('SELECT id, name, brand, category, description FROM products ORDER BY position, name'),
    pool.query('SELECT variant_id, product_id, label FROM product_variants ORDER BY product_id, position, variant_id'),
    pool.query('SELECT store_id, variant_id, price, stock, reserved FROM inventory')
  ]);
  const stores = storeRows.rows.map(row => ({
    id: row.id, name: row.name, lat: Number(row.lat), lng: Number(row.lng),
    prep: row.prep_minutes, rel: Number(row.reliability), status: row.status, open: row.open
  }));
  const products = productRows.rows.map(row => ({
    id: row.id, name: row.name, brand: row.brand, cat: row.category, desc: row.description,
    v: variantRows.rows.filter(variant => variant.product_id === row.id)
      .map(variant => ({ id: variant.variant_id, l: variant.label }))
  }));
  const inv = {};
  inventoryRows.rows.forEach(row => {
    inv[`${row.store_id}|${row.variant_id}`] = {
      price: Number(row.price), stock: Number(row.stock), res: Number(row.reserved)
    };
  });

  let orders = [];
  let users = user ? [user] : [];
  let auditEvents = [];
  let cart = {};
  if (user) {
    if (user.role === 'customer') cart = await readCart(pool, user.id);
    let filter = '';
    let params = [];
    if (user.role === 'customer') {
      filter = 'WHERE customer_user_id = $1 OR customer_email = $2';
      params = [user.id, user.email];
    } else if (user.role === 'store') {
      filter = 'WHERE store_id = $1';
      params = [user.storeId];
    } else if (user.role === 'rider') {
      filter = `WHERE rider_user_id = $1 OR rider_email = $2
        OR (status = 'ready_for_pickup' AND assignment_status = 'broadcasting')`;
      params = [user.id, user.email];
    }
    const orderRows = await pool.query(`SELECT * FROM orders ${filter} ORDER BY created_at DESC LIMIT 500`, params);
    if (orderRows.rows.length) {
      const ids = orderRows.rows.map(row => row.id);
      const events = await pool.query(
        `SELECT order_id, to_status, note FROM order_status_history
         WHERE order_id = ANY($1::bigint[]) ORDER BY id`,
        [ids]
      );
      const history = new Map();
      events.rows.forEach(event => {
        const key = String(event.order_id);
        if (!history.has(key)) history.set(key, []);
        history.get(key).push([event.to_status, event.note]);
      });
      orders = orderRows.rows.map(row => publicOrder({
        ...row,
        history: history.get(String(row.id)) || row.history
      }, user));
    }
    if (user.role === 'admin') {
      const userRows = await pool.query(`${userQuery} ORDER BY u.created_at DESC`);
      users = userRows.rows.map(row => publicUser(row, false));
      const audits = await pool.query(
        `SELECT id, request_id, actor_email, actor_name, actor_role, action,
                entity_type, entity_id, before_state, after_state, details, created_at
         FROM audit_events ORDER BY id DESC LIMIT 100`
      );
      auditEvents = audits.rows.map(row => ({
        ...row, id: Number(row.id), created_at: row.created_at
      }));
    }
  }
  const maxOrderId = await pool.query('SELECT COALESCE(MAX(id), 1000) AS max_id FROM orders');
  return {
    user,
    state: {
      users, stores, products, inv, orders,
      seq: Number(maxOrderId.rows[0].max_id) + 1,
      audit: auditEvents,
      cart
    }
  };
}

const server = http.createServer(async (request, response) => {
  const url = new URL(request.url, 'http://localhost');
  const requestId = crypto.randomUUID();
  if (url.pathname.startsWith('/api/')) {
    try {
      if (url.pathname === '/api/auth/signup' && request.method === 'POST') return await createAccount(request, response);
      if (url.pathname === '/api/auth/login' && request.method === 'POST') return await login(request, response);
      if (url.pathname === '/api/auth/google' && request.method === 'POST') return await googleLogin(request, response);
      if (url.pathname === '/api/auth/me' && request.method === 'GET') {
        return json(response, 200, { user: await findSessionUser(request) });
      }
      if (url.pathname === '/api/auth/logout' && request.method === 'POST') {
        const token = getSessionToken(request);
        if (token) {
          const user = await findSessionUser(request);
          await pool.query('DELETE FROM auth_sessions WHERE token_hash = $1', [hashToken(token)]);
          if (user) await audit(pool, user, 'auth.logout', 'user', user.id, null, { email: user.email, role: user.role });
        }
        response.setHeader('Set-Cookie', `urban_session=; ${cookieOptions(request, 0)}`);
        return json(response, 200, { ok: true });
      }
      if (url.pathname === '/api/health' && request.method === 'GET') {
        await pool.query('SELECT 1');
        return json(response, 200, { ok: true, database: 'connected' });
      }
      if (url.pathname === '/api/state' && request.method === 'GET') {
        const user = await findSessionUser(request);
        return json(response, 200, await loadState(user));
      }
      if (url.pathname === '/api/orders' && request.method === 'POST') {
        const user = await requireUser(request);
        return await runMutation(request, response, user, 'place-order', await readJson(request), requestId);
      }
      if (url.pathname === '/api/cart' && request.method === 'POST') {
        const user = await requireUser(request);
        const result = await updateCart(user, await readJson(request), requestId);
        return json(response, 200, { ok: true, ...result });
      }
      if (url.pathname.startsWith('/api/actions/') && request.method === 'POST') {
        const user = await requireUser(request);
        const action = url.pathname.slice('/api/actions/'.length);
        return await runMutation(request, response, user, action, await readJson(request), requestId);
      }
      return json(response, 404, { error: 'Not found' });
    } catch (error) {
      if (error.status >= 500 || !error.status) console.error('API request failed:', error.message);
      return json(response, error.status || 500, {
        error: error.status ? error.message : 'The request could not be completed.'
      });
    }
  }
  if (url.pathname === '/' || url.pathname === '/index.html' || url.pathname === '/URBAN Live Demo 1.html') {
    response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    return fs.createReadStream(demoFile).pipe(response);
  }
  response.writeHead(404);
  response.end('Not found');
});

initializeDatabase()
  .then(() => {
    server.listen(port, '0.0.0.0', () => {
      console.log(`URBAN app: http://localhost:${port}`);
      console.log('Database: PostgreSQL connected');
    });
    setInterval(() => {
      advanceAssignmentSearch().catch(error => console.error('Rider reassignment failed:', error.message));
    }, 1000).unref();
    setInterval(() => {
      refreshWaitingPayouts().catch(error => console.error('Rider payout refresh failed:', error.message));
    }, 60_000).unref();
  })
  .catch(error => {
    console.error('Database initialization failed:', error.message);
    process.exit(1);
  });
