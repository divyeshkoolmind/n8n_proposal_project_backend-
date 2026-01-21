const express = require("express");
const { runProposal } = require("../controllers/proposal.controller.js");
const { proposalLimiter } = require("../middlewares/ratelimit.middleware.js");

const router = express.Router();

router.post(
  "/run",
  proposalLimiter, // still protected by rate-limit
  runProposal,
);

module.exports = router;
