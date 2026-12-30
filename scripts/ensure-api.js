import { existsSync, readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { setTimeout as delay } from 'node:timers/promises';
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
  const local = config.SPRING_DATASOURCE_URL === 'jdbc:postgresql://127.0.0.1:55432/urban';
  if (process.platform === 'win32' && local && existsSync('.local/postgres/PG_VERSION')) {
    execFileSync('powershell.exe', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', 'scripts/local-db.ps1'], { stdio: 'inherit' });
  }
  if (await ready()) return;
  if (process.platform !== 'win32' || !local) {
    throw new Error('Start the configured API before running dev, or use npm run dev:ui for Vite alone.');
  }
  console.log('Starting Urban API on port ' + port + '…');
  execFileSync('powershell.exe', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', 'scripts/start-api.ps1'], { stdio: 'inherit' });
  for (let attempt = 0; attempt < 90; attempt++) {
    await delay(1000);
    if (await ready()) return;
  }
  throw new Error('Urban API did not become ready. Check .local/spring.log and .local/spring-error.log.');
}

try {
  await ensureApi();
  console.log('Urban API ready at ' + url);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
