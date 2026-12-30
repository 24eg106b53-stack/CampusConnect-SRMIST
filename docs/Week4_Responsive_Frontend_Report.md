# Week 4: Development of a Responsive Basic Front-End Using Node.js, Express and Bootstrap

**Project Title:** CampusConnect — Academic Events and Student Registration Management System  
**Institution:** SRM Institute of Science and Technology (SRMIST), Kattankulathur, Chennai  
**Aim:** To develop the basic responsive frontend of CampusConnect by applying MVC organization, Express view templates, reusable layouts, Bootstrap integration, and static resource management.

---

## Requirements Implemented

| # | Week 4 Requirement | Implementation |
|---|--------------------|----------------|
| 1 | Separate server processing, views, and static resources | `server.js` / `app.js`, `views/`, `public/css/`, `public/js/`, `public/images/` |
| 2 | Template engine independent of server | **Pug** (`views/*.pug`) configured via `app.set('view engine', 'pug')` |
| 3 | Responsive frontend framework | **Bootstrap 5.3.3** + **Bootstrap Icons 1.11.3** + custom SRM theme (`public/css/style.css`) |
| 4 | Reusable common layout | `views/layout.pug` including `partials/header.pug`, `partials/navbar.pug`, `partials/footer.pug` |
| 5 | Attractive homepage with objectives & categories | `views/home.pug` with SRMIST hero banner, live stats, announcements, upcoming events, and 6-card community grid |
| 6 | Academic Activities page | `views/events.pug` featuring Technical Workshops, Seminars, Hackathons, Guest Lectures, and Certification Programmes |
| 7 | Activity Details page | `views/event-details.pug` showing name, category, dept, date, time, venue, coordinator, capacity, deadline, and status |
| 8 | Student Registration page | `views/registration.pug` with student name, register number, department, year, email, phone, and event selector |
| 9 | Centralized styling & static resources | `public/css/style.css` using SRM Catalina Blue (`#0B3C74`) & Gold (`#D4A017`) CSS variables + custom vector crest & 6 campus images |
| 10 | Desktop, tablet & mobile responsiveness | Bootstrap responsive grid (`col-6 col-lg-3`, `col-md-6 col-lg-4`), collapsible navbar, fluid media queries |

---

## Custom Visual Assets Created (`public/images/`)
- `srm-campusconnect-logo.svg` — Custom SRMIST blue-and-gold circular academic emblem
- `campus-hero.jpg` — Modern Tech Park campus hero banner
- `tech-workshop.jpg` — Computer science workshop laboratory
- `hackathon.jpg` — Innovation centre coding hackathon arena
- `auditorium-seminar.jpg` — Grand university auditorium keynote seminar
- `campus-life-library.jpg` — Multi-story automated central library atrium
- `research-lab.jpg` — AI & robotics research laboratory

---

## Result

CampusConnect now provides a cohesive, responsive SRMIST frontend using Pug layouts, reusable partials, Bootstrap 5, custom branding, and static asset separation verified across desktop, tablet, and mobile viewports.
