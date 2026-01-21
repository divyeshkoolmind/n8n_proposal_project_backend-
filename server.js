require("dotenv").config();

const dotenv = require("dotenv");
const app = require("./src/app");
const logger = require("./src/utils/logger");
const { initSocket } = require("./socket");
const http = require("http");
dotenv.config();

const server = http.createServer(app);

initSocket(server);

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  logger.info(`🚀 Server running on port ${PORT}`);
});
