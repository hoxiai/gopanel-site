// 轻铺收银台桥接主动查单 (GET /api/minimal/checkout/status?reconcile=1)
// 通过 HMAC-SHA256 向桥接收银台查单并触发其对上游渠道（微信/支付宝）的实时核对。
// 仅在上游核对明确返回 unpaid/closed 时才允许释放订单占位；任何不明确状态一律返回 unknown。

const order = payload.order || {};
const normalizeBaseUrl = (value) => String(value || "").trim().replace(/\/+$/, "");
const normalizePath = (value, fallback) => {
  const raw = String(value || fallback || "").trim();
  if (!raw) return "";
  return raw.startsWith("/") ? raw : `/${raw}`;
};

const checkoutBaseUrl = normalizeBaseUrl(config.checkoutBaseUrl || config.baseUrl || "");
const checkoutSecret = String(config.checkoutSecret || config.secret || "").trim();
const statusPath = normalizePath(config.statusPath, "/api/minimal/checkout/status");

if (!checkoutBaseUrl || !checkoutSecret) {
  return {
    ok: false,
    status: "unknown",
    message: "Qingpu config missing checkoutBaseUrl or checkoutSecret",
  };
}

let parsedBase;
try {
  parsedBase = new URL(checkoutBaseUrl);
} catch {
  return { ok: false, status: "unknown", message: "Invalid Qingpu checkoutBaseUrl" };
}
const isLocalHttp =
  parsedBase.protocol === "http:"
  && ["localhost", "127.0.0.1", "[::1]"].includes(parsedBase.hostname);
if (parsedBase.protocol !== "https:" && !isLocalHttp) {
  return { ok: false, status: "unknown", message: "Qingpu checkoutBaseUrl must use HTTPS" };
}

const externalOrderId = String(order.id || "").trim();
const hasTradeReference = Boolean(String(order.tradeNo || "").trim());
if (!externalOrderId) {
  return { ok: false, status: "unknown", message: "Missing externalOrderId" };
}

// APay 切换渠道会复用 tradeNo，桥接站却优先按 orderId 查找。只用创建时的幂等键，按签名顺序发送。
const searchParams = new URLSearchParams({ externalOrderId, reconcile: "1" });
const signedPath = `${statusPath}?${searchParams.toString()}`;
const timestamp = Date.now().toString();
const bodyHash = crypto.sha256("");
const signatureBase = ["GET", signedPath, bodyHash].join("\n");
const signature = crypto.hmacSha256(`${timestamp}\n${signatureBase}`, checkoutSecret);

const currency = value => String(value || "").trim().toUpperCase();
const positive = value => {
  const n = typeof value === "number" || typeof value === "string" ? Number(value) : NaN;
  return Number.isFinite(n) && n > 0 ? n : NaN;
};
const matches = (left, right) => Math.abs(positive(left) - positive(right)) <= 0.001;

// sourceAmount 是下单时记录的原价，不能替代实付。只按创建时锁定的换算快照核对，不用今日汇率重算。
const matchesPaidOrder = (d) => {
  const original = currency(order.currency);
  const settled = currency(d.currency);
  const attach = d.attach || {};
  if (!original || !settled || !positive(order.amount) || !positive(d.amount)) return false;
  if ([d.sourceAmount, attach.originalAmount].some(v => v != null && !matches(v, order.amount))
    || [d.sourceCurrency, attach.originalCurrency].some(v => v != null && currency(v) !== original)
    || (attach.settlementCurrency != null && currency(attach.settlementCurrency) !== settled)
    || (attach.settlementAmount != null && !matches(attach.settlementAmount, d.amount))) return false;
  if (settled === original) return matches(d.amount, order.amount);
  if (original !== "USD" || settled !== "CNY" || settled !== currency(config.settlementCurrency || "CNY")) return false;
  const rate = positive(d.exchangeRate ?? attach.exchangeRate);
  if (!rate || (attach.exchangeRate != null && positive(attach.exchangeRate) !== rate)) return false;
  return matches(d.amount, Math.round(Number(order.amount) * rate * 100) / 100);
};

try {
  const response = await fetch(`${checkoutBaseUrl}${signedPath}`, {
    method: "GET",
    headers: {
      Accept: "application/json",
      "X-APay-Timestamp": timestamp,
      "X-APay-Signature": signature,
      "X-APayShop-Timestamp": timestamp,
      "X-APayShop-Signature": signature,
    },
    redirect: "error",
  });

  const payloadJson = await response.json().catch(() => null);

  if (response.status === 404) {
    const statusMsg = String(payloadJson?.statusMessage || payloadJson?.message || "").trim();
    if (!hasTradeReference && /^Order not found$/i.test(statusMsg)) {
      return { ok: true, status: "unpaid", raw: payloadJson };
    }
    return {
      ok: false,
      status: "unknown",
      message: statusMsg || "Qingpu checkout status returned 404",
      raw: payloadJson,
    };
  }

  if (!response.ok || !payloadJson || payloadJson.code !== 0 || !payloadJson.data) {
    return {
      ok: false,
      status: "unknown",
      message: String(payloadJson?.statusMessage || payloadJson?.message || `Qingpu status query failed (${response.status})`),
      raw: payloadJson,
    };
  }

  const d = payloadJson.data;
  const remoteExternalId = String(d.externalOrderId || "").trim();
  if (remoteExternalId !== externalOrderId) {
    return {
      ok: false,
      status: "unknown",
      message: "Qingpu externalOrderId mismatch",
      raw: d,
    };
  }

  const remoteOrderId = String(d.orderId || "").trim();
  if (!remoteOrderId) {
    return { ok: false, status: "unknown", message: "Missing Qingpu bridge order id", raw: d };
  }
  const payStatus = String(d.payStatus || "").trim().toLowerCase();
  const orderStatus = String(d.status || "").trim().toLowerCase();

  if (payStatus === "paid") {
    if (!matchesPaidOrder(d)) {
      return { ok: false, status: "unknown", message: "Qingpu payment facts mismatch", raw: d };
    }
    return {
      ok: true,
      status: "paid",
      tradeNo: remoteOrderId,
      amount: Number(order.amount),
      raw: d,
    };
  }

  if (["refunded", "cancelled", "deleted"].includes(payStatus) || orderStatus === "deleted") {
    return {
      ok: true,
      status: "closed",
      tradeNo: remoteOrderId,
      raw: d,
    };
  }

  if (payStatus === "pending" || payStatus === "failed") {
    const reconcile = d.reconcile && typeof d.reconcile === "object" ? d.reconcile : null;
    if (reconcile) {
      const outcome = String(reconcile.outcome || "").trim().toLowerCase();
      if (outcome === "unpaid") {
        return { ok: true, status: "unpaid", tradeNo: remoteOrderId, raw: d };
      }
      if (outcome === "closed") {
        return { ok: true, status: "closed", tradeNo: remoteOrderId, raw: d };
      }
      return {
        ok: false,
        status: "unknown",
        message: String(reconcile.message || `Qingpu upstream reconcile outcome: ${outcome || "unknown"}`),
        raw: d,
      };
    }

    // 兼容尚未升级 reconcile 字段的旧版桥接站：仅在桥接侧从未拉起任何上游渠道时才确认未付
    const remoteMethod = String(d.payMethod || "").trim().toLowerCase();
    const remoteTradeNo = String(d.tradeNo || "").trim();
    if ((!remoteMethod || remoteMethod === "none") && !remoteTradeNo) {
      return { ok: true, status: "unpaid", tradeNo: remoteOrderId, raw: d };
    }
    return {
      ok: false,
      status: "unknown",
      message: "Qingpu bridge did not return upstream reconciliation result",
      raw: d,
    };
  }

  return {
    ok: false,
    status: "unknown",
    message: `Unexpected Qingpu payStatus: ${payStatus || "empty"}`,
    raw: d,
  };
} catch (error) {
  return {
    ok: false,
    status: "unknown",
    message: `Qingpu query failed: ${error.message}`,
  };
}
