// Standalone Week 3 reference server (before MVC expansion in Weeks 4–6)
// Run directly with: node docs/week3-starter-server.js
const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>CampusConnect — SRMIST</title>
</head>
<body>
  <h1>CampusConnect</h1>
  <h2>Welcome to the CampusConnect Academic Portal</h2>
  <p><strong>Institution:</strong> SRM Institute of Science and Technology (SRMIST)</p>
  <p><strong>Description:</strong> Academic Events and Student Registration Management System</p>
  <p><strong>Purpose:</strong> A centralized platform for managing university academic activities and student registrations.</p>
</body>
</html>`);
});

const server = app.listen(PORT, '127.0.0.1');
server.on('listening', () => {
  console.log('CampusConnect server started successfully.');
  console.log('Server running at http://127.0.0.1:' + PORT);
});
server.on('error', (error) => {
  console.error('Unable to start server:', error.message);
  process.exitCode = 1;
});
