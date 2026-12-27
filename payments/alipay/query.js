// 支付宝开放平台主动查单 (alipay.trade.query)
// 用于回调延迟/丢失后的补偿核对，以及超时占位释放前的最终支付状态确认。

const order = payload.order || {};
const normalizePem = (value) => String(value || "").replace(/\\n/g, "\n").trim();

const appid = String(config.appid || config.appId || "").trim();
const privateKey = normalizePem(config.privateKey || config.private_key || "");
const alipayPublicKey = normalizePem(
  config.alipayPublicKey || config.alipay_public_key || config.publicKey || "",
);
const gateway = String(config.gateway || config.gatewayUrl || "https://openapi.alipay.com/gateway.do").trim();
const charset = String(config.charset || "utf-8").trim();
const signType = String(config.signType || config.sign_type || "RSA2").trim().toUpperCase();
const version = String(config.version || "1.0").trim();
const appAuthToken = String(config.appAuthToken || config.app_auth_token || "").trim();
const timestampOffsetMinutes = Number(
  config.timestampOffsetMinutes ?? config.timestamp_offset_minutes ?? 480,
);

if (!appid || !privateKey || !alipayPublicKey) {
  return {
    ok: false,
    status: "unknown",
    message: "Alipay config missing appid/privateKey/alipayPublicKey",
  };
}

if (signType !== "RSA2") {
  return {
    ok: false,
    status: "unknown",
    message: `Unsupported Alipay signType: ${signType}. Only RSA2 is supported.`,
  };
}

let gatewayUrl;
try {
  gatewayUrl = new URL(gateway);
} catch {
  return { ok: false, status: "unknown", message: "Invalid Alipay gateway URL" };
}
if (
  gatewayUrl.protocol !== "https:"
  || gatewayUrl.pathname !== "/gateway.do"
  || !["openapi.alipay.com", "openapi.alipaydev.com", "openapi-sandbox.dl.alipaydev.com"].includes(gatewayUrl.hostname)
) {
  return { ok: false, status: "unknown", message: "Unsupported Alipay gateway" };
}

const outTradeNo = String(order.id || "").trim();
if (!outTradeNo) {
  return { ok: false, status: "unknown", message: "Missing out_trade_no" };
}

const offset = Number.isFinite(timestampOffsetMinutes) ? timestampOffsetMinutes : 480;
const timestamp = new Date(Date.now() + offset * 60_000).toISOString().slice(0, 19).replace("T", " ");

const fields = {
  app_id: appid,
  method: "alipay.trade.query",
  format: "JSON",
  charset,
  sign_type: "RSA2",
  timestamp,
  version,
  biz_content: JSON.stringify({ out_trade_no: outTradeNo }),
};
if (appAuthToken) fields.app_auth_token = appAuthToken;
const appCertSn = String(config.appCertSn || config.app_cert_sn || "").trim();
const alipayRootCertSn = String(config.alipayRootCertSn || config.alipay_root_cert_sn || "").trim();
if (appCertSn) fields.app_cert_sn = appCertSn;
if (alipayRootCertSn) fields.alipay_root_cert_sn = alipayRootCertSn;

const canonical = Object.keys(fields)
  .filter((key) => fields[key] !== undefined && fields[key] !== null && String(fields[key]) !== "")
  .sort()
  .map((key) => `${key}=${String(fields[key])}`)
  .join("&");
fields.sign = crypto.rsaSha256Sign(canonical, privateKey);

const extractSignedObject = (raw, key) => {
  const location = raw.indexOf(`"${key}"`);
  if (location < 0) return null;
  const colon = raw.indexOf(":", location + key.length + 2);
  if (colon < 0) return null;
  const start = raw.indexOf("{", colon);
  if (start < 0) return null;
  let depth = 0;
  let quoted = false;
  let escaped = false;
  for (let i = start; i < raw.length; i++) {
    const ch = raw[i];
    if (quoted) {
      if (escaped) escaped = false;
      else if (ch === "\\") escaped = true;
      else if (ch === '"') quoted = false;
    } else if (ch === '"') {
      quoted = true;
    } else if (ch === "{") {
      depth++;
    } else if (ch === "}" && --depth === 0) {
      return raw.slice(start, i + 1);
    }
  }
  return null;
};

try {
  const response = await fetch(gatewayUrl.toString(), {
    method: "POST",
    headers: {
      "Content-Type": `application/x-www-form-urlencoded;charset=${charset}`,
      Accept: "application/json",
    },
    body: new URLSearchParams(fields).toString(),
    redirect: "error",
  });

  const raw = await response.text();
  if (!response.ok || raw.length > 2_000_000) {
    return {
      ok: false,
      status: "unknown",
      message: `Alipay query HTTP ${response.status}`,
    };
  }

  let envelope;
  try {
    envelope = JSON.parse(raw);
  } catch {
    return { ok: false, status: "unknown", message: "Alipay gateway returned non-JSON response" };
  }

  const sign = typeof envelope?.sign === "string" ? envelope.sign.trim() : "";
  const signedNode = extractSignedObject(raw, "alipay_trade_query_response");
  if (!sign || !signedNode) {
    return {
      ok: false,
      status: "unknown",
      message: "Missing Alipay query response envelope or signature",
      raw: envelope,
    };
  }

  const isSignValid =
    crypto.rsaSha256Verify(signedNode, sign, alipayPublicKey)
    || (signedNode.includes("\\/") && crypto.rsaSha256Verify(signedNode.replace(/\\\//g, "/"), sign, alipayPublicKey));
  if (!isSignValid) {
    return {
      ok: false,
      status: "unknown",
      message: "Invalid Alipay query response signature",
    };
  }

  const resp = JSON.parse(signedNode);
  const code = String(resp.code || "").trim();
  const subCode = String(resp.sub_code || "").trim();

  if (code === "40004" && subCode === "ACQ.TRADE_NOT_EXIST") {
    return { ok: true, status: "unpaid", raw: resp };
  }

  if (code !== "10000") {
    return {
      ok: false,
      status: "unknown",
      message: String(resp.sub_msg || resp.msg || subCode || code || "Alipay query failed"),
      raw: resp,
    };
  }

  if (resp.out_trade_no !== outTradeNo) {
    return {
      ok: false,
      status: "unknown",
      message: "Alipay query out_trade_no mismatch",
      raw: resp,
    };
  }

  const tradeStatus = String(resp.trade_status || "").trim();
  let status = "unknown";
  if (tradeStatus === "TRADE_SUCCESS" || tradeStatus === "TRADE_FINISHED") {
    status = "paid";
  } else if (tradeStatus === "WAIT_BUYER_PAY") {
    status = "unpaid";
  } else if (tradeStatus === "TRADE_CLOSED") {
    status = "closed";
  }

  const tradeNo = typeof resp.trade_no === "string" ? resp.trade_no.trim() : "";
  const amountText = typeof resp.total_amount === "number" || typeof resp.total_amount === "string"
    ? String(resp.total_amount).trim() : "";
  const totalAmount = Number(amountText);
  if (status === "paid") {
    // This domestic adapter submits total_amount in CNY. A precreate result may
    // hold the merchant order ID, not the final Alipay trade_no.
    if (!tradeNo || order.currency !== "CNY"
      || (resp.trans_currency !== undefined && resp.trans_currency !== order.currency)
      || (resp.currency !== undefined && resp.currency !== order.currency)) {
      return { ok: false, status: "unknown", message: "Missing Alipay trade number or inconsistent payment currency" };
    }
    if (!/^\d+(?:\.\d{1,2})?$/.test(amountText) || !Number.isFinite(totalAmount)
      || totalAmount <= 0 || totalAmount !== Number(order.amount)) {
      return { ok: false, status: "unknown", message: "Missing or inconsistent Alipay total_amount" };
    }
  }

  console.log("[alipay] 查单结果", JSON.stringify({
    outTradeNo,
    tradeStatus,
    status,
    tradeNo: tradeNo || "",
  }));

  return {
    ok: status !== "unknown",
    status,
    tradeNo: tradeNo || undefined,
    amount: Number.isFinite(totalAmount) && totalAmount > 0 ? totalAmount : undefined,
    raw: resp,
  };
} catch (error) {
  return {
    ok: false,
    status: "unknown",
    message: `Alipay query failed: ${error.message}`,
  };
}
