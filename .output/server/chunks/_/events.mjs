import { gA as ensurePanelCollectorScheduler, gB as evaluateMonitors } from '../nitro/nitro.mjs';
import 'drizzle-orm';
import 'node:crypto';
import '@adonisjs/hash';
import '@adonisjs/hash/drivers/scrypt';
import 'node:http2';
import 'node:fs';
import 'zod';
import 'crypto';
import 'node:path';
import '@nuxthub/blob';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:async_hooks';
import 'postgres';
import 'drizzle-orm/postgres-js';
import 'drizzle-orm/d1';
import 'node:module';
import 'mysql2/promise';
import 'drizzle-orm/mysql2';
import 'drizzle-orm/pg-core';
import 'drizzle-orm/sqlite-core';
import 'drizzle-orm/mysql-core';
import 'maxmind';
import 'node:os';
import 'node:fs/promises';
import 'fs';
import 'path';
import 'node:url';
import '@iconify/utils';
import 'consola';
import 'node:child_process';
import 'process';
import 'buffer';
import 'node:zlib';
import 'node:dns/promises';
import 'node:net';

const TICK_MS = 6e4;
let timer = null;
let running = false;
const tick = async () => {
  if (running) return;
  running = true;
  try {
    await evaluateMonitors();
  } catch (error) {
    console.error("[panel-monitor] evaluate failed:", error);
  } finally {
    running = false;
  }
};
async function startThemeBackgroundWorkers() {
  await ensurePanelCollectorScheduler().catch(() => {
  });
  if (timer) return;
  timer = setInterval(() => void tick(), TICK_MS);
  console.log("[panel-monitor] monitor evaluator started");
}
async function stopThemeBackgroundWorkers() {
  if (timer) {
    clearInterval(timer);
    timer = null;
  }
}

export { startThemeBackgroundWorkers, stopThemeBackgroundWorkers };
//# sourceMappingURL=events.mjs.map
