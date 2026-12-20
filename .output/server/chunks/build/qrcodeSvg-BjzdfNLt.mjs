var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
const EXP_TABLE = new Array(256);
const LOG_TABLE = new Array(256);
for (let i = 0; i < 8; i++) {
  EXP_TABLE[i] = 1 << i;
}
for (let i = 8; i < 256; i++) {
  EXP_TABLE[i] = EXP_TABLE[i - 4] ^ EXP_TABLE[i - 5] ^ EXP_TABLE[i - 6] ^ EXP_TABLE[i - 8];
}
for (let i = 0; i < 255; i++) {
  LOG_TABLE[EXP_TABLE[i]] = i;
}
function glog(n) {
  if (n < 1) throw new Error(`glog(${n})`);
  return LOG_TABLE[n];
}
function gexp(n) {
  let v = n;
  while (v < 0) v += 255;
  while (v >= 256) v -= 255;
  return EXP_TABLE[v];
}
class QRPolynomial {
  constructor(num, shift) {
    __publicField(this, "num");
    let offset = 0;
    while (offset < num.length && num[offset] === 0) {
      offset++;
    }
    this.num = new Array(num.length - offset + shift).fill(0);
    for (let i = 0; i < num.length - offset; i++) {
      this.num[i] = num[i + offset];
    }
  }
  get(index) {
    return this.num[index];
  }
  getLength() {
    return this.num.length;
  }
  multiply(e) {
    const num = new Array(this.getLength() + e.getLength() - 1).fill(0);
    for (let i = 0; i < this.getLength(); i++) {
      for (let j = 0; j < e.getLength(); j++) {
        num[i + j] ^= gexp(glog(this.get(i)) + glog(e.get(j)));
      }
    }
    return new QRPolynomial(num, 0);
  }
  mod(e) {
    if (this.getLength() - e.getLength() < 0) {
      return this;
    }
    const ratio = glog(this.get(0)) - glog(e.get(0));
    const num = [...this.num];
    for (let i = 0; i < e.getLength(); i++) {
      num[i] ^= gexp(glog(e.get(i)) + ratio);
    }
    return new QRPolynomial(num, 0).mod(e);
  }
}
const MAX_QR_VERSION = 40;
const ECC_CODEWORDS_PER_BLOCK_M = [
  -1,
  10,
  16,
  26,
  18,
  24,
  16,
  18,
  22,
  22,
  26,
  30,
  22,
  22,
  24,
  24,
  28,
  28,
  26,
  26,
  26,
  26,
  28,
  28,
  28,
  28,
  28,
  28,
  28,
  28,
  28,
  28,
  28,
  28,
  28,
  28,
  28,
  28,
  28,
  28,
  28
];
const NUM_ERROR_CORRECTION_BLOCKS_M = [
  -1,
  1,
  1,
  1,
  2,
  2,
  4,
  4,
  4,
  5,
  5,
  5,
  8,
  9,
  9,
  10,
  10,
  11,
  13,
  14,
  16,
  17,
  17,
  18,
  20,
  21,
  23,
  25,
  26,
  28,
  29,
  31,
  33,
  35,
  37,
  38,
  40,
  43,
  45,
  47,
  49
];
function getNumRawDataModules(version) {
  let result = (16 * version + 128) * version + 64;
  if (version >= 2) {
    const numAlign = Math.floor(version / 7) + 2;
    result -= (25 * numAlign - 10) * numAlign - 55;
    if (version >= 7) {
      result -= 36;
    }
  }
  return result;
}
function getAlignmentPatternPositions(version) {
  if (version === 1) return [];
  const size = version * 4 + 17;
  const numAlign = Math.floor(version / 7) + 2;
  const step = version === 32 ? 26 : Math.floor((version * 4 + numAlign * 2 + 1) / (numAlign * 2 - 2)) * 2;
  const result = new Array(numAlign);
  result[0] = 6;
  for (let i = numAlign - 1, pos = size - 7; i >= 1; i--, pos -= step) {
    result[i] = pos;
  }
  return result;
}
function getRSBlocks(typeNumber) {
  if (typeNumber < 1 || typeNumber > MAX_QR_VERSION) {
    throw new Error(`Unsupported QR version: ${typeNumber}`);
  }
  const numBlocks = NUM_ERROR_CORRECTION_BLOCKS_M[typeNumber];
  const eccPerBlock = ECC_CODEWORDS_PER_BLOCK_M[typeNumber];
  const rawCodewords = Math.floor(getNumRawDataModules(typeNumber) / 8);
  const numShortBlocks = numBlocks - rawCodewords % numBlocks;
  const shortBlockLen = Math.floor(rawCodewords / numBlocks);
  const list = [];
  for (let i = 0; i < numBlocks; i++) {
    const totalCount = i < numShortBlocks ? shortBlockLen : shortBlockLen + 1;
    list.push({ totalCount, dataCount: totalCount - eccPerBlock });
  }
  return list;
}
class QRBitBuffer {
  constructor() {
    __publicField(this, "buffer", []);
    __publicField(this, "length", 0);
  }
  put(num, length) {
    for (let i = 0; i < length; i++) {
      this.putBit((num >>> length - i - 1 & 1) === 1);
    }
  }
  putBit(bit) {
    const bufIndex = Math.floor(this.length / 8);
    if (this.buffer.length <= bufIndex) {
      this.buffer.push(0);
    }
    if (bit) {
      this.buffer[bufIndex] |= 128 >>> this.length % 8;
    }
    this.length++;
  }
}
function getBCHDigit(data) {
  let digit = 0;
  let v = data;
  while (v !== 0) {
    digit++;
    v >>>= 1;
  }
  return digit;
}
const G15 = 1 << 10 | 1 << 8 | 1 << 5 | 1 << 4 | 1 << 2 | 1 << 1 | 1 << 0;
const G18 = 1 << 12 | 1 << 11 | 1 << 10 | 1 << 9 | 1 << 8 | 1 << 5 | 1 << 2 | 1 << 0;
const G15_MASK = 1 << 14 | 1 << 12 | 1 << 10 | 1 << 4 | 1 << 1;
function getBCHTypeInfo(data) {
  let d = data << 10;
  while (getBCHDigit(d) - getBCHDigit(G15) >= 0) {
    d ^= G15 << getBCHDigit(d) - getBCHDigit(G15);
  }
  return (data << 10 | d) ^ G15_MASK;
}
function getBCHTypeNumber(data) {
  let d = data << 12;
  while (getBCHDigit(d) - getBCHDigit(G18) >= 0) {
    d ^= G18 << getBCHDigit(d) - getBCHDigit(G18);
  }
  return data << 12 | d;
}
function getErrorCorrectPolynomial(errorCorrectLength) {
  let a = new QRPolynomial([1], 0);
  for (let i = 0; i < errorCorrectLength; i++) {
    a = a.multiply(new QRPolynomial([1, gexp(i)], 0));
  }
  return a;
}
function getLengthInBits(type) {
  return type < 10 ? 8 : 16;
}
function getMask(maskPattern, i, j) {
  switch (maskPattern) {
    case 0:
      return (i + j) % 2 === 0;
    case 1:
      return i % 2 === 0;
    case 2:
      return j % 3 === 0;
    case 3:
      return (i + j) % 3 === 0;
    case 4:
      return (Math.floor(i / 2) + Math.floor(j / 3)) % 2 === 0;
    case 5:
      return i * j % 2 + i * j % 3 === 0;
    case 6:
      return (i * j % 2 + i * j % 3) % 2 === 0;
    case 7:
      return (i * j % 3 + (i + j) % 2) % 2 === 0;
    default:
      return false;
  }
}
function createBytes(buffer, rsBlocks) {
  let offset = 0;
  let maxDcCount = 0;
  let maxEcCount = 0;
  const dcdata = new Array(rsBlocks.length);
  const ecdata = new Array(rsBlocks.length);
  for (let r = 0; r < rsBlocks.length; r++) {
    const dcCount = rsBlocks[r].dataCount;
    const ecCount = rsBlocks[r].totalCount - dcCount;
    maxDcCount = Math.max(maxDcCount, dcCount);
    maxEcCount = Math.max(maxEcCount, ecCount);
    dcdata[r] = new Array(dcCount);
    for (let i = 0; i < dcCount; i++) {
      dcdata[r][i] = 255 & buffer.buffer[i + offset];
    }
    offset += dcCount;
    const rsPoly = getErrorCorrectPolynomial(ecCount);
    const rawPoly = new QRPolynomial(dcdata[r], rsPoly.getLength() - 1);
    const modPoly = rawPoly.mod(rsPoly);
    ecdata[r] = new Array(rsPoly.getLength() - 1);
    for (let i = 0; i < ecdata[r].length; i++) {
      const modIndex = i + modPoly.getLength() - ecdata[r].length;
      ecdata[r][i] = modIndex >= 0 ? modPoly.get(modIndex) : 0;
    }
  }
  const data = [];
  for (let i = 0; i < maxDcCount; i++) {
    for (let r = 0; r < rsBlocks.length; r++) {
      if (i < dcdata[r].length) {
        data.push(dcdata[r][i]);
      }
    }
  }
  for (let i = 0; i < maxEcCount; i++) {
    for (let r = 0; r < rsBlocks.length; r++) {
      if (i < ecdata[r].length) {
        data.push(ecdata[r][i]);
      }
    }
  }
  return data;
}
function buildMatrix(bytes, typeNumber, maskPattern) {
  const moduleCount = typeNumber * 4 + 17;
  const modules = Array.from(
    { length: moduleCount },
    () => new Array(moduleCount).fill(null)
  );
  const setupProbe = (row2, col) => {
    for (let r = -1; r <= 7; r++) {
      if (row2 + r <= -1 || moduleCount <= row2 + r) continue;
      for (let c = -1; c <= 7; c++) {
        if (col + c <= -1 || moduleCount <= col + c) continue;
        if (0 <= r && r <= 6 && (c === 0 || c === 6) || 0 <= c && c <= 6 && (r === 0 || r === 6) || 2 <= r && r <= 4 && 2 <= c && c <= 4) {
          modules[row2 + r][col + c] = true;
        } else {
          modules[row2 + r][col + c] = false;
        }
      }
    }
  };
  setupProbe(0, 0);
  setupProbe(moduleCount - 7, 0);
  setupProbe(0, moduleCount - 7);
  const pos = getAlignmentPatternPositions(typeNumber);
  for (let i = 0; i < pos.length; i++) {
    for (let j = 0; j < pos.length; j++) {
      const row2 = pos[i];
      const col = pos[j];
      if (modules[row2][col] !== null) continue;
      for (let r = -2; r <= 2; r++) {
        for (let c = -2; c <= 2; c++) {
          modules[row2 + r][col + c] = r === -2 || r === 2 || c === -2 || c === 2 || r === 0 && c === 0;
        }
      }
    }
  }
  for (let i = 8; i < moduleCount - 8; i++) {
    if (modules[i][6] === null) modules[i][6] = i % 2 === 0;
    if (modules[6][i] === null) modules[6][i] = i % 2 === 0;
  }
  const typeInfoBits = getBCHTypeInfo(0 << 3 | maskPattern);
  for (let i = 0; i < 15; i++) {
    const mod = (typeInfoBits >> i & 1) === 1;
    if (i < 6) modules[i][8] = mod;
    else if (i < 8) modules[i + 1][8] = mod;
    else modules[moduleCount - 15 + i][8] = mod;
    if (i < 8) modules[8][moduleCount - i - 1] = mod;
    else if (i < 9) modules[8][15 - i] = mod;
    else modules[8][15 - i - 1] = mod;
  }
  modules[moduleCount - 8][8] = true;
  if (typeNumber >= 7) {
    const typeNumBits = getBCHTypeNumber(typeNumber);
    for (let i = 0; i < 18; i++) {
      const mod = (typeNumBits >> i & 1) === 1;
      modules[Math.floor(i / 3)][i % 3 + moduleCount - 8 - 3] = mod;
      modules[i % 3 + moduleCount - 8 - 3][Math.floor(i / 3)] = mod;
    }
  }
  const rsBlocks = getRSBlocks(typeNumber);
  const buffer = new QRBitBuffer();
  buffer.put(4, 4);
  buffer.put(bytes.length, getLengthInBits(typeNumber));
  for (let i = 0; i < bytes.length; i++) {
    buffer.put(bytes[i], 8);
  }
  let totalDataCount = 0;
  for (const b of rsBlocks) totalDataCount += b.dataCount;
  if (buffer.length + 4 <= totalDataCount * 8) {
    buffer.put(0, 4);
  }
  while (buffer.length % 8 !== 0) {
    buffer.putBit(false);
  }
  while (buffer.length < totalDataCount * 8) {
    buffer.put(236, 8);
    if (buffer.length >= totalDataCount * 8) break;
    buffer.put(17, 8);
  }
  const data = createBytes(buffer, rsBlocks);
  let inc = -1;
  let row = moduleCount - 1;
  let bitIndex = 7;
  let byteIndex = 0;
  for (let col = moduleCount - 1; col > 0; col -= 2) {
    if (col === 6) col--;
    while (true) {
      for (let c = 0; c < 2; c++) {
        if (modules[row][col - c] === null) {
          let dark = false;
          if (byteIndex < data.length) {
            dark = (data[byteIndex] >>> bitIndex & 1) === 1;
          }
          if (getMask(maskPattern, row, col - c)) {
            dark = !dark;
          }
          modules[row][col - c] = dark;
          bitIndex--;
          if (bitIndex === -1) {
            byteIndex++;
            bitIndex = 7;
          }
        }
      }
      row += inc;
      if (row < 0 || moduleCount <= row) {
        row -= inc;
        inc = -inc;
        break;
      }
    }
  }
  return modules.map((r) => r.map(Boolean));
}
function evaluateMaskPenalty(matrix) {
  const n = matrix.length;
  let penalty = 0;
  for (let r = 0; r < n; r++) {
    let runColor = matrix[r][0];
    let runLen = 1;
    for (let c = 1; c < n; c++) {
      if (matrix[r][c] === runColor) {
        runLen++;
      } else {
        if (runLen >= 5) penalty += 3 + (runLen - 5);
        runColor = matrix[r][c];
        runLen = 1;
      }
    }
    if (runLen >= 5) penalty += 3 + (runLen - 5);
  }
  for (let c = 0; c < n; c++) {
    let runColor = matrix[0][c];
    let runLen = 1;
    for (let r = 1; r < n; r++) {
      if (matrix[r][c] === runColor) {
        runLen++;
      } else {
        if (runLen >= 5) penalty += 3 + (runLen - 5);
        runColor = matrix[r][c];
        runLen = 1;
      }
    }
    if (runLen >= 5) penalty += 3 + (runLen - 5);
  }
  for (let r = 0; r < n - 1; r++) {
    for (let c = 0; c < n - 1; c++) {
      const color = matrix[r][c];
      if (matrix[r][c + 1] === color && matrix[r + 1][c] === color && matrix[r + 1][c + 1] === color) {
        penalty += 3;
      }
    }
  }
  const isFinderPattern = (get, start) => get(start) && !get(start + 1) && get(start + 2) && get(start + 3) && get(start + 4) && !get(start + 5) && get(start + 6);
  const isFourLight = (get, from, to) => {
    if (from < 0 || to > n) return false;
    for (let i = from; i < to; i++) {
      if (get(i)) return false;
    }
    return true;
  };
  for (let r = 0; r < n; r++) {
    const getRow = (c) => Boolean(matrix[r][c]);
    for (let c = 0; c <= n - 7; c++) {
      if (isFinderPattern(getRow, c) && (isFourLight(getRow, c - 4, c) || isFourLight(getRow, c + 7, c + 11))) {
        penalty += 40;
      }
    }
  }
  for (let c = 0; c < n; c++) {
    const getCol = (r) => Boolean(matrix[r][c]);
    for (let r = 0; r <= n - 7; r++) {
      if (isFinderPattern(getCol, r) && (isFourLight(getCol, r - 4, r) || isFourLight(getCol, r + 7, r + 11))) {
        penalty += 40;
      }
    }
  }
  let darkCount = 0;
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (matrix[r][c]) darkCount++;
    }
  }
  const totalCount = n * n;
  const k = Math.floor(Math.abs(darkCount * 20 - totalCount * 10) / totalCount);
  penalty += k * 10;
  return penalty;
}
function selectBestMatrix(bytes, typeNumber) {
  let bestMatrix = null;
  let bestPenalty = Number.POSITIVE_INFINITY;
  for (let mask = 0; mask < 8; mask++) {
    const candidate = buildMatrix(bytes, typeNumber, mask);
    const penalty = evaluateMaskPenalty(candidate);
    if (penalty < bestPenalty) {
      bestPenalty = penalty;
      bestMatrix = candidate;
    }
  }
  return bestMatrix;
}
function generateQrCodeSvg(content, options = {}) {
  var _a, _b, _c, _d;
  const trimmed = content.trim();
  if (!trimmed) return "";
  const bytes = new TextEncoder().encode(trimmed);
  let typeNumber = 0;
  for (let t = 1; t <= MAX_QR_VERSION; t++) {
    const blocks = getRSBlocks(t);
    const totalDataCount = blocks.reduce((acc, b) => acc + b.dataCount, 0);
    const neededBits = 4 + getLengthInBits(t) + bytes.length * 8;
    if (neededBits <= totalDataCount * 8) {
      typeNumber = t;
      break;
    }
  }
  if (typeNumber === 0) {
    throw new Error(`QR payload exceeds maximum capacity (${bytes.length} bytes)`);
  }
  const matrix = selectBestMatrix(bytes, typeNumber);
  const moduleCount = matrix.length;
  const size = (_a = options.size) != null ? _a : 240;
  const margin = Math.max(4, (_b = options.margin) != null ? _b : 4);
  const darkColor = (_c = options.darkColor) != null ? _c : "#09090b";
  const lightColor = (_d = options.lightColor) != null ? _d : "#ffffff";
  const totalModules = moduleCount + margin * 2;
  const paths = [];
  for (let r = 0; r < moduleCount; r++) {
    let c = 0;
    while (c < moduleCount) {
      if (!matrix[r][c]) {
        c++;
        continue;
      }
      let run = 1;
      while (c + run < moduleCount && matrix[r][c + run]) {
        run++;
      }
      paths.push(`M${c + margin},${r + margin}h${run}v1h-${run}z`);
      c += run;
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${totalModules} ${totalModules}"><rect width="${totalModules}" height="${totalModules}" fill="${lightColor}" rx="1.5"/><path d="${paths.join("")}" fill="${darkColor}"/></svg>`;
}
function buildApayMobileQrPayload(origin, token, candidateOrigins) {
  const cleanOrigin = origin.trim().replace(/\/+$/, "");
  const rawPeers = Array.isArray(candidateOrigins) ? candidateOrigins.map((item) => String(item || "").trim().replace(/\/+$/, "")).filter((item) => item && item !== cleanOrigin) : [];
  const nonIpv6Peers = rawPeers.filter((item) => !item.includes("["));
  const peers = (nonIpv6Peers.length > 0 ? nonIpv6Peers : rawPeers).slice(0, 2);
  return JSON.stringify({
    type: "apay",
    url: cleanOrigin,
    token: token.trim(),
    ...peers.length > 0 ? { peers } : {}
  });
}

export { buildApayMobileQrPayload as b, generateQrCodeSvg as g };
//# sourceMappingURL=qrcodeSvg-BjzdfNLt.mjs.map
