# Week 6: Development of Dynamic Webpages and Application Deployment Using Node.js, Express.js and Netlify

**Project Title:** CampusConnect — Academic Events and Student Registration Management System  
**Institution:** SRM Institute of Science and Technology (SRMIST), Kattankulathur, Chennai  
**Aim:** To enhance and deploy the CampusConnect web application using Node.js, Express.js, and Netlify by implementing separation of application data from views, MVC architecture, dynamic webpage rendering, reusable views, conditional content presentation, and web application deployment.

---

## Data Separation & Complete MVC Architecture

All academic event records, university metadata, announcements, and calendar milestones are maintained independently inside `data/`:

- `data/events.json` — Contains all required fields for every event:
  - Event ID & Event Name (`id`, `name`)
  - Event Category (`category`)
  - Organizing Department (`department`)
  - Event Description (`description`)
  - Date, Time, and Venue (`date`, `displayDate`, `time`, `venue`)
  - Event Coordinator (`coordinator`, `coordinatorEmail`)
  - Maximum Participation Capacity (`capacity`, `registeredCount`)
  - Registration Deadline (`deadline`, `displayDeadline`)
  - Registration Status (`status`: `"Open"` or `"Closed"`)
- `data/announcements.json` — Dynamic university announcements feed
- `data/calendar.json` — Odd & Even Semester 2025–2026 academic calendar entries
- `data/university.json` — SRMIST metadata, stats, departments, research centres, and student services
- `models/dataStore.js` — Reads JSON dynamically on every request so **editing `data/events.json` immediately reflects on `/` , `/events`, `/events/:id`, and `/registration/:id` without modifying any Pug view or controller!**

## Conditional Presentation & Error Handling

1. **Open Event (`/registration/EVT-2026-001`):** Displays event summary card + complete student registration form + confirmation receipt upon valid POST submission.
2. **Closed Event (`/registration/EVT-2026-005`):** Hides the registration form completely and renders a styled **"Registration Is Closed"** notice with links to open events and announcements.
3. **Unavailable Event (`/events/EVT-9999` or `/registration/INVALID`):** Returns HTTP `404` and renders `views/error.pug` inside the shared SRMIST header/navbar/footer layout without crashing the server.

## Demo Guide: Updating Events (Week 6 Steps 8 & 12)

1. Open `data/events.json`.
2. Add a new object (e.g., `EVT-2026-009`), edit an existing event title/venue, or change `"status": "Open"` to `"status": "Closed"`.
3. Refresh `http://127.0.0.1:3000/events` — changes appear immediately without editing any `.pug` file or restarting Node!
4. Commit and push to GitHub (or run `netlify deploy --prod`) — Netlify automatically redeploys and serves the updated event live.

## Netlify Deployment Configuration

- **`app.js`**: Exports the configured Express app without calling `app.listen()`.
- **`server.js`**: Imports `app.js` and listens locally on `127.0.0.1:3000`.
- **`netlify/functions/server.js`**: Wraps `app.js` with `serverless-http`.
- **`netlify.toml`**: Configures `publish = "public"`, serverless `directory = "netlify/functions"`, `included_files` for `views/**`, `data/**`, `controllers/**`, `routes/**`, `models/**`, `app.js`, and redirect rules for static assets + Express routes.

### Deploying to Netlify (2 Ways)
**Option A — GitHub + Netlify Dashboard (Recommended for auto-redeploy on updates):**
1. Create a GitHub repository and push this `CampusConnect` folder:
   ```bash
   git init
   git add .
   git commit -m "Complete CampusConnect SRMIST Weeks 1-6"
   git remote add origin https://github.com/<your-username>/CampusConnect-SRMIST.git
   git push -u origin main
   ```
2. Log in to [https://app.netlify.com](https://app.netlify.com) → **Add new site** → **Import an existing project** → select your GitHub repo.
3. Netlify reads `netlify.toml` automatically. Click **Deploy site**.
4. You receive a live public HTTPS URL (`https://<site-name>.netlify.app`).
5. Every time you edit `data/events.json` and push to `main`, Netlify automatically redeploys!

**Option B — Netlify CLI:**
```bash
npm install -g netlify-cli
netlify login
netlify deploy --prod
```

---

## Result

CampusConnect achieves complete MVC separation, dynamic JSON-backed rendering, conditional Open/Closed registration behavior, resilient 404 handling, and production-ready Netlify serverless deployment configuration.
