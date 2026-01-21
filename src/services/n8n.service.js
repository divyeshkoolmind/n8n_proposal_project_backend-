const axios = require("axios");
const logger = require("../utils/logger.js");

async function triggerN8nById(id) {
  try {
    const res = await axios.post(
      process.env.N8N_WEBHOOK_URL,
      { id },
      { timeout: 5 * 60 * 1000 },
    );

    const data = res.data;

    console.log("RAW AXIOS DATA:", data);

    let payload = {};

    // 🔥 CASE 1: n8n returns array
    if (Array.isArray(data) && data.length > 0) {
      payload = data[0]?.json || {};
    }

    // 🔥 CASE 2: n8n returns object
    else if (typeof data === "object" && data !== null) {
      payload = data;
    }

    const logs = payload.logs || [];
    const results = payload.results || payload;
    const executionId = payload.executionId || logs[0]?.executionId || null;

    console.log("PARSED PAYLOAD:", payload);
    console.log("FINAL executionId:", executionId);

    logger.info("n8n workflow completed", {
      id,
      logCount: logs.length,
      executionId,
    });

    return {
      results,
      logs,
      executionId,
      raw: payload,
    };
  } catch (err) {
    logger.error("n8n webhook failed", {
      id,
      error: err.response?.data || err.message,
    });

    throw new Error("Failed to trigger n8n workflow");
  }
}

module.exports = { triggerN8nById };
