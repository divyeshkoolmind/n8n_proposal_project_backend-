const { triggerN8nById } = require("../services/n8n.service.js");
const logger = require("../utils/logger.js");

async function runProposal(req, res) {
  try {
    const { id } = req.body;

    if (!id || typeof id !== "string") {
      return res.status(400).json({
        success: false,
        message: "Valid ID is required",
      });
    }

    const cleanId = id.trim();

    logger.info("Proposal trigger request", { id: cleanId });

    const n8nResponse = await triggerN8nById(cleanId);

    const results = n8nResponse.results || n8nResponse;
    console.log("n8n response from controllers", n8nResponse);
    const logs = n8nResponse.logs || [];

    console.log("n8n logs from controllers", logs);

    // 🔥 CORRECT extraction
    const executionId = n8nResponse.executionId || logs[0]?.executionId || null;

    console.log("hey this is my executionID", executionId);

    logger.info("Proposal workflow completed", {
      id: cleanId,
      logCount: logs.length,
      executionId,
    });

    return res.status(200).json({
      success: true,
      message: "Proposal workflow started",
      data: results,
      logs, // final logs (backup)
      executionId, // 🔥 socket.io ke liye
    });
  } catch (error) {
    logger.error("Proposal trigger failed", {
      error: error.message,
    });

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
}

module.exports = { runProposal };
