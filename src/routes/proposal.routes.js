const express = require("express");
const { runProposal } = require("../controllers/proposal.controller");
const { proposalLimiter } = require("../middlewares/rateLimit.middleware");

const router = express.Router();

router.post(
  "/run",
  proposalLimiter, // still protected by rate-limit
  runProposal,
);

module.exports = router;
