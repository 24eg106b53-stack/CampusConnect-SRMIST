# CampusConnect — SRM Institute of Science and Technology (SRMIST)

A complete **Weeks 1–6 Full-Stack Web Development (MERN Stack Track)** project built for **SRM Institute of Science and Technology (SRMIST), Kattankulathur, Chennai**.

CampusConnect unifies academic events (Technical Workshops, Seminars, Hackathons, Guest Lectures, Certification Programmes), university announcements, an interactive 2025–2026 Odd & Even Semester Academic Calendar (with `.ics` download), and conditional online student registration inside a clean MVC Express.js + Pug + Bootstrap 5 architecture ready for **Netlify** deployment.

## Quick Start (Local)

```bash
npm install
npm start
```

Then open **http://127.0.0.1:3000** in your browser.

## Project Structure (Complete MVC)

```text
CampusConnect/
├── app.js                 # Express app configuration (shared by local & Netlify)
├── server.js              # Local HTTP server (port 3000)
├── netlify.toml           # Netlify build, redirects & included_files config
├── netlify/functions/
│   └── server.js          # serverless-http wrapper for Netlify Functions
├── data/                  # Decoupled data layer (Week 6)
│   ├── events.json
│   ├── announcements.json
│   ├── calendar.json
│   └── university.json
├── models/dataStore.js    # Dynamic JSON reader
├── controllers/           # MVC Controllers (Week 5)
├── routes/                # Modular Express Routers (Week 5)
├── views/                 # Reusable Pug templates & partials (Week 4)
├── public/                # Static CSS, JS, logo crest & 6 campus images
└── docs/                  # Complete Week 1–6 reports + Week 3 starter snapshot
```

## Week 1–6 Submission Documents

- [Week 1 — Project Proposal](docs/Week1_Project_Proposal.md)
- [Week 2 — SRS & Architecture Design](docs/Week2_SRS_and_Architecture.md)
- [Week 3 — Web Server Lab Report](docs/Week3_Web_Server_Lab_Report.md) (+ `docs/week3-starter-server.js`)
- [Week 4 — Responsive Frontend Report](docs/Week4_Responsive_Frontend_Report.md)
- [Week 5 — Routing, Controllers & Views Report](docs/Week5_Routing_Controllers_Views_Report.md)
- [Week 6 — Dynamic Webpages & Netlify Deployment](docs/Week6_Dynamic_Webpages_and_Netlify_Deployment.md)
