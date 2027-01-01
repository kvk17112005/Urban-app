import { existsSync, readFileSync } from 'node:fs';
import { parse } from 'dotenv';

const config = existsSync('.env') ? parse(readFileSync('.env')) : {};
const port = Number(config.PORT || process.env.PORT || 3000);
const url = 'http://127.0.0.1:' + port + '/api/state';

async function ready() {
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(1500) });
    if (!response.ok) return false;
    const data = await response.json();
    return Array.isArray(data.state?.products);
  } catch {
    return false;
  }
}

async function ensureApi() {
  if (await ready()) return;
  throw new Error('Start the backend separately (cd ../backend && npm run spring), or use npm run dev:ui for Vite alone.');
}

try {
  await ensureApi();
  console.log('Urban API ready at ' + url);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
