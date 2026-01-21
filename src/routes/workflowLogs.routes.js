const express = require("express");
const router = express.Router();
const { emitWorkflowLog } = require("../../socket.js");

// In-memory (later DB)
const workflowLogs = [];

router.post("/workflow/logs", (req, res) => {
  const logEntry = {
    ...req.body,
    receivedAt: new Date().toISOString(),
  };

  workflowLogs.push(logEntry);

  console.log(
    "📊 Workflow Log:",
    logEntry.step,
    "- Items:",
    logEntry.itemCount,
  );

  // 🔥 Realtime emit
  emitWorkflowLog(logEntry.executionId, logEntry);

  res.json({ success: true });
});

router.get("/workflow/logs/:executionId", (req, res) => {
  const logs = workflowLogs.filter(
    (log) => log.executionId === req.params.executionId,
  );

  res.json({ success: true, logs });
});

module.exports = router;
