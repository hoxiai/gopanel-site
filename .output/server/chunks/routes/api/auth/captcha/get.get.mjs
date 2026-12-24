import { d as defineEventHandler, aR as resolveClientIp, aS as checkIpRateLimit, e as createError, eU as CAPTCHA_BACKGROUNDS, eV as createCaptchaChallengeToken, eW as generateCaptchaBackgroundWithSlot, eX as generateCaptchaPiece, eY as PUZZLE_PATH } from '../../../../nitro/nitro.mjs';
import crypto from 'node:crypto';
import 'drizzle-orm';
import 'node:zlib';
import '@adonisjs/hash';
import '@adonisjs/hash/drivers/scrypt';
import 'node:http2';
import 'node:fs';
import 'zod';
import 'node:fs/promises';
import 'node:path';
import 'crypto';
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
import 'fs';
import 'path';
import 'node:url';
import '@iconify/utils';
import 'consola';
import 'node:child_process';
import 'process';
import 'buffer';
import 'node:dns/promises';
import 'node:net';

const get_get = defineEventHandler((event) => {
  const ip = resolveClientIp(event);
  const rl = checkIpRateLimit(`captcha:get:${ip}`, { max: 60, windowMs: 6e4 });
  if (!rl.ok) {
    throw createError({
      statusCode: 429,
      statusMessage: "Too Many Requests",
      message: "\u8BF7\u6C42\u8FC7\u4E8E\u9891\u7E41\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5"
    });
  }
  const targetX = crypto.randomInt(50, 241);
  const targetY = crypto.randomInt(20, 86);
  const bgIndex = crypto.randomInt(0, CAPTCHA_BACKGROUNDS.length);
  const nonce = crypto.randomBytes(16).toString("hex");
  const token = createCaptchaChallengeToken({
    x: targetX,
    y: targetY,
    bgIndex,
    timestamp: Date.now(),
    nonce,
    ip
  });
  const bgWithSlot = generateCaptchaBackgroundWithSlot(targetX, targetY, bgIndex);
  const pieceImg = generateCaptchaPiece(targetX, targetY, bgIndex);
  return {
    success: true,
    data: {
      token,
      bg: bgWithSlot,
      pieceImg,
      pieceY: targetY,
      puzzlePath: PUZZLE_PATH,
      pieceWidth: 52,
      pieceHeight: 52
    }
  };
});

export { get_get as default };
//# sourceMappingURL=get.get.mjs.map
