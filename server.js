const app = require('./app');
const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, '127.0.0.1');

server.on('listening', () => {
  console.log('CampusConnect server started successfully.');
  console.log(`Server running at http://127.0.0.1:${PORT}`);
});

server.on('error', (error) => {
  console.error('Unable to start server:', error.message);
  process.exitCode = 1;
});
