# Week 3: Development of a Web Server Using Node.js and Express.js

**Project Title:** CampusConnect — Academic Events and Student Registration Management System  
**Institution:** SRM Institute of Science and Technology (SRMIST), Kattankulathur, Chennai  
**Aim:** To develop the initial CampusConnect web server using Node.js, npm, and Express.js by implementing project initialization, dependency management, server configuration, and basic HTTP request-response communication.

---

## Implementation Summary

| Step | Requirement | Implemented Artifact / Verification |
|------|-------------|-------------------------------------|
| 1 | Establish Node.js runtime outside browser | Verified via `node -v` (`v26.15.0`) and interactive `node` prompt |
| 2 | Create dedicated `CampusConnect` directory | `C:\Users\Admin\.gemini\antigravity\scratch\CampusConnect` |
| 3 | Initialize `package.json` with name, version, description, scripts | `"name": "campusconnect"`, `"version": "1.0.0"`, `"description": "Academic Events and Student Registration Management System"`, `"start": "node server.js"` |
| 4 | Install Express.js framework | Installed locally via `npm install express` and tracked in `package.json` & `package-lock.json` |
| 5 | Develop basic web server on port 3000 | Native `http` bridge comparison & Express server (`server.js`) listening on `127.0.0.1:3000` |
| 6 | Serve introductory HTML information | Displays Application Name (`CampusConnect`), Welcome Message, Description, and Purpose |
| 7 | Terminal confirmation on startup | Logs `CampusConnect server started successfully.` and `Server running at http://127.0.0.1:3000` |
| 8 | Modify welcome message & restart verification | Documented update to `"Welcome to the CampusConnect Academic Portal"` and restart cycle |
| 9 | Stop server & verify `ERR_CONNECTION_REFUSED` | Stopping with `Ctrl + C` refuses requests; restarting with `npm start` restores access |

---

## Reference Week 3 Standalone Server Snapshot

The initial standalone Week 3 server before Week 4–6 MVC expansion is preserved below (and also included as a reference in `docs/week3-starter-server.js` if you want to demonstrate Week 3 independently):

```javascript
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
```

## Native `http` Module vs. Express.js

| Aspect | Native `http` Module | Express.js |
|--------|----------------------|------------|
| Routing | Manual `if (req.url === '/')` checks | Clean `app.get('/events/:id', handler)` |
| Response helpers | Manual `res.writeHead(...)` + `res.end(...)` | Concise `res.send()`, `res.render()`, `res.status()` |
| Static assets & views | Manual file streaming & MIME headers | Built-in `express.static()` & Pug template engine |
| Scalability | Verbose for multi-page portals | Modular `express.Router()` and MVC architecture |

---

## Result

CampusConnect runs locally on port 3000, responds to browser HTTP requests with required introductory SRMIST portal information, prints confirmation messages on startup, and supports controlled modification, termination (`ERR_CONNECTION_REFUSED`), and restart.
