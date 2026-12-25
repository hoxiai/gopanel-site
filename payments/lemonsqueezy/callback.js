// ====== Lemon Squeezy Callback Script ======
// LS Webhooks arrive at /api/webhooks/[order_id]
// or via polling from frontend.

const orderId = payload.urlOrderId;
const body = payload.body || {};

// Webhook events usually contain data in body.meta and body.data
const meta = body.meta || {};
const data = body.data || {};
const attributes = data.attributes || {};

// Crucial: we look for the custom order_id we passed in create.js
const customData = meta.custom_data || {};
const lsOrderId = customData.order_id || payload.query.order_id;
const finalOrderId = orderId || lsOrderId;

// LS provides order_number (e.g. 10423) or identifier (e.g. e2a4-f9...)
const tradeNo = attributes.identifier || attributes.order_number || data.id || payload.query.checkout_id || "";

if (!finalOrderId) {
  return {
    isSignValid: false,
    orderId: finalOrderId,
    status: "failed",
    responseBody: "fail: no orderId found in custom data or url",
    tradeNo: tradeNo,
  };
}

const apiKey = config.apiKey || config.api_key || "";
let isSignValid = false;
let status = "pending";
let amount;

try {
  // If this is a webhook push, it comes with an X-Signature header.
  // In our generic webhook system, verifying HMAC SHA256 might be complex without a crypto module in edge.
  // Instead, the most secure way is to fetch the order details back from LS API if we have an identifier.
  
  if (tradeNo && apiKey) {
    // If it's a subscription event, we fetch the subscription
    // If it's an order event, we fetch the order
    const eventName = meta.event_name || "";
    let endpoint = "";
    
    if (eventName.includes("subscription")) {
      endpoint = `/v1/subscriptions/${data.id}`;
    } else if (eventName.includes("order")) {
      endpoint = `/v1/orders/${data.id}`;
    } else {
      // Default to checking order if it's a direct checkout_id or identifier
      endpoint = `/v1/orders/${tradeNo}`; 
    }

    const verifyRes = await fetch(`https://api.lemonsqueezy.com${endpoint}`, {
      method: "GET",
      headers: {
        "Accept": "application/vnd.api+json",
        "Authorization": `Bearer ${apiKey}`
      }
    });

    const verifyData = await verifyRes.json();
    
    // Verify both API lookup success and order ownership via server-side custom_data when present
    if (verifyRes.ok && verifyData.data) {
      const verifyAttrs = verifyData.data.attributes || {};
      const verifiedOrderId = verifyData.meta?.custom_data?.order_id
        || verifyAttrs.first_order_item?.custom_data?.order_id
        || customData.order_id;
      if (verifiedOrderId && String(verifiedOrderId) !== String(finalOrderId)) {
        throw new Error(`Order ID mismatch. System: ${finalOrderId}, Lemon Squeezy: ${verifiedOrderId}`);
      }
      isSignValid = true;

      if (eventName.includes("subscription") || verifyData.data.type === "subscriptions") {
        if (verifyAttrs.status === "active" || verifyAttrs.status === "past_due") {
          status = "paid";
        } else if (verifyAttrs.status === "expired" || verifyAttrs.status === "cancelled") {
          status = "failed";
        }
      } else {
        if (verifyAttrs.status === "paid") {
          status = "paid";
          // Lemon Squeezy `total` is integer cents; never pass formatted currency strings like "$10.00"
          if (verifyAttrs.total !== undefined && verifyAttrs.total !== null && Number.isFinite(Number(verifyAttrs.total))) {
            amount = Number(verifyAttrs.total) / 100;
          }
        } else if (verifyAttrs.status === "refunded") {
          status = "refunded";
        }
      }
    } else {
      throw new Error(`Failed to verify Lemon Squeezy record: ${verifyData.errors?.[0]?.title || verifyRes.status}`);
    }
  } else {
    throw new Error("Missing Lemon Squeezy tradeNo or apiKey; refusing unverified webhook.");
  }

} catch (e) {
  console.error("Lemon Squeezy verification error:", e.message);
  return {
    isSignValid: false,
    orderId: finalOrderId,
    status: "failed",
    responseBody: `fail: verification error - ${e.message}`,
    tradeNo: tradeNo,
  };
}

// Return unified result
return {
  isSignValid: isSignValid,
  orderId: finalOrderId,
  tradeNo: String(tradeNo),
  status: status,
  amount: amount,
  responseBody: "success",
};