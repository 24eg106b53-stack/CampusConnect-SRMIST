# Week 5: Development of Application Routing, Controllers and Views Using Node.js and Express.js

**Project Title:** CampusConnect — Academic Events and Student Registration Management System  
**Institution:** SRM Institute of Science and Technology (SRMIST), Kattankulathur, Chennai  
**Aim:** To develop an organized and navigable CampusConnect web application using Node.js and Express.js by implementing modular application routing, controllers, MVC-based project organization, reusable webpage views, and systematic HTTP request-response communication.

---

## Modular MVC Directory Structure

- `routes/pageRoutes.js` — Institutional pages, announcements, academic calendar, `.ics` export, contact
- `routes/eventRoutes.js` — Event catalog, search/filter, JSON feed, unique `/events/:id` detail route
- `routes/registrationRoutes.js` — Student registration GET/POST handlers (with optional `/:id`)
- `controllers/pageController.js` — Renders Home, About, Academics, Research, Campus Life, Announcements, Calendar, Student Services, Contact
- `controllers/eventController.js` — Handles filtering, searching, event lookup, and missing-event 404 errors
- `controllers/registrationController.js` — Enforces Open/Closed state, validates form inputs, generates confirmation reference ID
- `views/` — Reusable Pug templates inheriting `views/layout.pug`

## Complete Route Map

| URL Path | HTTP Method | Controller Handler | View Rendered |
|----------|-------------|--------------------|---------------|
| `/` | GET | `pageController.homePage` | `home.pug` |
| `/about` | GET | `pageController.aboutPage` | `about.pug` |
| `/academics` | GET | `pageController.academicsPage` | `academics.pug` |
| `/research` | GET | `pageController.researchPage` | `research.pug` |
| `/campus-life` | GET | `pageController.campusLifePage` | `campus-life.pug` |
| `/announcements` | GET | `pageController.announcementsPage` | `announcements.pug` |
| `/events` | GET | `eventController.listEvents` | `events.pug` |
| `/events/api/list` | GET | `eventController.apiListEvents` | JSON response |
| `/events/:id` | GET | `eventController.eventDetails` | `event-details.pug` / `error.pug` |
| `/calendar` | GET | `pageController.calendarPage` | `calendar.pug` |
| `/calendar/export.ics` | GET | `pageController.exportCalendarIcs` | iCalendar download |
| `/registration` | GET / POST | `registrationController` | `registration.pug` |
| `/registration/:id` | GET / POST | `registrationController` | `registration.pug` / `error.pug` |
| `/student-services` | GET | `pageController.studentServicesPage` | `student-services.pug` |
| `/contact` | GET / POST | `pageController` | `contact.pug` |
| `/*` (invalid URL) | ANY | 404 middleware in `app.js` | `error.pug` (404) |

---

## Result

Every university page, announcement, event detail view, calendar route, registration link, footer link, and invalid-route fallback operates smoothly through modular Express routers and controllers while maintaining a single shared SRMIST Bootstrap layout.
