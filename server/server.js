// Simple json-server wrapper for /api endpoints
const jsonServer = require("json-server");
const server = jsonServer.create();
const router = jsonServer.router("server/db.json");
const middlewares = jsonServer.defaults();

const PORT = 9000;

server.use(middlewares);
server.use("/api", router);
server.listen(PORT, () => {
  console.log(`JSON Server is running in http://localhost:${PORT}`);
});
