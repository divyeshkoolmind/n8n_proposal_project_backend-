const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const morgan = require("morgan");

const proposalRoutes = require("./routes/proposal.routes");
const errorMiddleware = require("./middlewares/error.middleware");

const WorkfloeRoutes = require("../src/routes/workflowLogs.routes");

const app = express();

app.use(morgan("dev"));
app.use(helmet());
app.use(cors());
app.use(express.json());

app.use("/api/proposal", proposalRoutes);
app.use("/api", require("./routes/workflowLogs.routes"));

app.use(errorMiddleware);

module.exports = app;
