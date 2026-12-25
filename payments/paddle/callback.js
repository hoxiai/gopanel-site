// ====== Paddle 回调配置 (Serverless Sandbox Script) ======
// Paddle Webhook 通常会通过 POST 推送到 /api/webhooks/[order_id]
// 并且带有一系列表单数据 (application/x-www-form-urlencoded)
// 也可以通过前端返回查询

const orderId = payload.urlOrderId;
const body = payload.body || {};

// Paddle sends a passthrough parameter which we set to our orderId
// Sometimes it's nested or JSON stringified depending on settings
const passthrough = body.passthrough || payload.query.passthrough;
const tradeNo = body.checkout_id || body.subscription_id || payload.query.checkout_id || "";

if (!orderId && !passthrough) {
  return {
    isSignValid: false,
    orderId: orderId,
    status: "failed",
    responseBody: "fail: no orderId or passthrough",
    tradeNo: tradeNo,
  };
}

const finalOrderId = orderId || passthrough;

const vendorId = config.vendorId || config.vendor_id || "";
const vendorAuthCode = config.vendorAuthCode || config.vendor_auth_code || "";
const environment = config.environment || "sandbox";
const apiBaseUrl =
  environment === "live"
    ? "https://vendors.paddle.com/api/2.0"
    : "https://sandbox-vendors.paddle.com/api/2.0";

let isSignValid = false;
let status = "pending";
let amount;

try {
  // We can either verify the signature locally (requires public key and node.js crypto)
  // OR we can make a server-side call to verify the checkout/subscription status
  
  if (tradeNo) {
    // Server-side verification
    let endpoint = "";
    let reqBodyParams = new URLSearchParams();
    reqBodyParams.append("vendor_id", vendorId);
    reqBodyParams.append("vendor_auth_code", vendorAuthCode);

    // Check if it's a subscription by looking for subscription-specific fields
    const isSubscription = body.subscription_id || body.alert_name?.includes("subscription");

    if (isSubscription) {
      endpoint = "/subscription/users";
      reqBodyParams.append("subscription_id", String(tradeNo));
    } else {
      endpoint = "/checkout/orders";
      reqBodyParams.append("checkout_id", String(tradeNo));
    }

    const orderRes = await fetch(`${apiBaseUrl}${endpoint}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: reqBodyParams.toString()
    });

    const orderData = await orderRes.json();

    if (!orderData.success) {
      throw new Error(`Paddle API Error: ${orderData.error?.message || "Unknown Verification Error"}`);
    }

    // Verify server-side passthrough binding to prevent cross-order replay
    if (isSubscription) {
      const subInfo = orderData.response?.[0];
      const remotePassthrough = subInfo?.passthrough;
      if (remotePassthrough && String(remotePassthrough) !== String(finalOrderId)) {
        throw new Error(`Order ID mismatch. System: ${finalOrderId}, Paddle: ${remotePassthrough}`);
      }
      isSignValid = true;
      if (subInfo && (subInfo.state === "active" || subInfo.state === "trialing")) {
        status = "paid";
      }
    } else {
      const checkoutInfo = orderData.response;
      const remotePassthrough = checkoutInfo?.checkout?.passthrough || checkoutInfo?.order?.passthrough;
      if (remotePassthrough && String(remotePassthrough) !== String(finalOrderId)) {
        throw new Error(`Order ID mismatch. System: ${finalOrderId}, Paddle: ${remotePassthrough}`);
      }
      isSignValid = true;
      if (checkoutInfo && checkoutInfo.state === "processed") {
        status = "paid";
        if (checkoutInfo.checkout && checkoutInfo.checkout.amount) {
           amount = parseFloat(checkoutInfo.checkout.amount);
        }
      }
    }
  } else {
    throw new Error("Missing Paddle checkout_id/subscription_id for server-side verification; refusing unverified webhook.");
  }

} catch (e) {
  console.error("Paddle verification error:", e.message);
  return {
    isSignValid: false,
    orderId: finalOrderId,
    status: "failed",
    responseBody: `fail: verification error - ${e.message}`,
    tradeNo: tradeNo,
  };
}

// 4. Return standard result
return {
  isSignValid: isSignValid,
  orderId: finalOrderId,
  tradeNo: tradeNo,
  status: status,
  amount: amount,
  responseBody: "success",
};