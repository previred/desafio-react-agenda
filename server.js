// Root server.js to match original repo instructions:
// Start JSON server with: node server.js
const jsonServer = require('json-server');
const path = require('path');
const server = jsonServer.create();
const router = jsonServer.router(path.join(__dirname, 'server', 'db.json'));
const middlewares = jsonServer.defaults();

const PORT = process.env.PORT || 9000;

server.use(middlewares);
server.use('/api', router);

server.listen(PORT, () => {
  console.log(`JSON Server is running in http://localhost:${PORT}`);
});
