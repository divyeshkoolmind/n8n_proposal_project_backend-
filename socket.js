const { Server } = require("socket.io");

let io;

function initSocket(server) {
  io = new Server(server, {
    cors: { origin: "*" },
  });
}

function emitWorkflowLog(executionId, log) {
  if (io) {
    io.emit(`workflow-log-${executionId}`, log);
  }
}

module.exports = { initSocket, emitWorkflowLog };
