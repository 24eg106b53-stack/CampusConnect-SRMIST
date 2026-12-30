# Week 2: Requirement Specification and Designing the MERN Stack Application Architecture

**Project Title:** CampusConnect — Academic Events and Student Registration Management System  
**Institution:** SRM Institute of Science and Technology (SRMIST), Kattankulathur, Chennai  
**Course / Phase:** Full-Stack Web Development (MERN Stack) — Week 2  
**Name:** ________________________  
**Register / Roll No.:** ________________________  
**Department:** Computer Science and Engineering (CSE)  

---

## Aim

To prepare the Software Requirement Specification (SRS) and design a scalable full-stack application architecture for **CampusConnect** at SRMIST by applying MERN stack concepts, modular application planning, staged development, and hardware architecture principles.

---

## 1. Functional Requirements (FR)

| ID | Module | Requirement Description | Priority |
|----|--------|-------------------------|----------|
| **FR-01** | Home & Discovery | Homepage shall display university branding, hero call-to-action, latest announcements, upcoming academic events, and academic community cards. | High |
| **FR-02** | Events Catalog | Users shall browse Technical Workshops, Seminars, Hackathons, Guest Lectures, and Certification Programmes. | High |
| **FR-03** | Search & Filter | Users shall filter academic events by category, status (`Open`/`Closed`), and search keyword (title, department, venue). | High |
| **FR-04** | Event Details | Each event shall be accessible via a unique URL (`/events/:id`) displaying all 12 core attributes (ID, name, category, department, description, date, time, venue, coordinator, capacity, deadline, status). | High |
| **FR-05** | Conditional Registration | Student Registration page (`/registration/:id`) shall display the registration form **only when status is `Open`** and display an informative notice when `Closed`. | High |
| **FR-06** | Form Validation | Registration form shall validate student name, register number, department, email, and event selection before acceptance. | High |
| **FR-07** | Registration Confirmation | Upon valid submission, the system shall return a confirmation page displaying a unique reference ID and submitted summary. | High |
| **FR-08** | Academic Calendar | Portal shall provide a structured Odd & Even Semester 2025–2026 academic calendar with milestones, exams, events, and holidays. | Medium |
| **FR-09** | News & Announcements | Portal shall maintain university announcements independently and render them dynamically on `/` and `/announcements`. | High |
| **FR-10** | Institutional Pages | Portal shall provide `/about`, `/academics`, `/research`, `/campus-life`, `/student-services`, and `/contact` under a unified layout. | Medium |
| **FR-11** | Error Handling | Invalid URLs or nonexistent event IDs shall render a styled 404/error page inside the shared layout without crashing the server. | High |
| **FR-12** | Data Independence | Updating event records or toggling registration status in `data/` shall update rendered webpages without editing views or controllers. | High |

---

## 2. Non-Functional Requirements (NFR)

| Category | Requirement Specification | Target Metric / Standard |
|----------|---------------------------|--------------------------|
| **Usability** | Clear SRMIST visual hierarchy, consistent top navbar/footer, descriptive buttons and badges | Intuitive first-time navigation within 2 clicks |
| **Responsiveness** | Mobile-first fluid grid built with Bootstrap 5 | Seamless rendering on 360 px mobile, 768 px tablet, 1440 px desktop |
| **Performance** | Lightweight server-rendered Pug views, compressed imagery, static asset caching | Initial page response < 300 ms locally; < 1.5 s on CDN |
| **Security** | HTTPS in production, server-side input validation, Pug auto-escaping against XSS, no exposed secrets | Zero raw HTML injection; validated POST payloads |
| **Maintainability** | Strict MVC separation (`routes/`, `controllers/`, `views/`, `data/`, `public/`) | Independent edits per layer without cross-module regressions |
| **Availability & Portability** | Deployable locally (`npm start`) and cloud-hosted via Netlify Serverless Functions | 99.9% platform uptime target on Netlify |

---

## 3. Functional Modules

1. **Public & University Information Module (`pageController`)**
   - Home, About Us, Academics, Research, Campus Life, News & Announcements, Academic Calendar, Student Services, Contact Us
2. **Academic Events & Discovery Module (`eventController`)**
   - Event listing with filtering & search, Event Details (`/events/:id`), unavailable-event error handling
3. **Student Registration Module (`registrationController`)**
   - Event selection, conditional Open/Closed rendering, server-side validation, confirmation view with reference ID
4. **Data & Coordinator Maintenance Layer (`data/`)**
   - `events.json`, `announcements.json`, `calendar.json`, `departments.json` (ready for drop-in replacement with MongoDB/Mongoose in Phase 2)

---

## 4. Preliminary Webpage Designs (Wireframes)

### A. Homepage (`/`)
```text
+-----------------------------------------------------------------------+
| Students | Faculty | Staff       Quick Links | Calendar | Contact     |
+-----------------------------------------------------------------------+
| [SRM Crest]  SRM INSTITUTE OF SCIENCE & TECHNOLOGY                    |
|              CampusConnect — Academic Engagement Portal               |
+-----------------------------------------------------------------------+
| Home | About | Academics | Research | Campus Life | Events | Calendar |
+-----------------------------------------------------------------------+
|  [Hero Banner: "Discover. Learn. Participate." + Campus Photo]        |
|  [Explore Events]  [Academic Calendar]  [Register Now]                |
+----------------------------------+------------------------------------+
| Latest Announcements  [View All] | Upcoming Academic Events [View All]|
| • Item 1 + Date                  | [FEB 18] Event Title | Venue | Open|
| • Item 2 + Date                  | [FEB 24] Event Title | Venue | Open|
+----------------------------------+------------------------------------+
|                Explore Our Academic Community (6 Cards)               |
|  [Academics]   [Research]   [Campus Life]                             |
|  [Events]      [Calendar]   [Student Services]                        |
+-----------------------------------------------------------------------+
| Footer: About | Academic Resources | Quick Links | SRMIST Address     |
+-----------------------------------------------------------------------+
```

### B. Academic Events Listing (`/events`)
```text
+-----------------------------------------------------------------------+
| Page Banner: Academic Events & Programmes                             |
| [Search input...] [Category v] [Status v] [Filter]                    |
+-----------------------------------------------------------------------+
| [Event Image]  [Category Badge] [OPEN / CLOSED]                       |
| Full-Stack MERN Development Workshop                                  |
| Dept: CSE | Date: 18 Jan 2026 | Venue: Tech Park TP-402 | 120 Seats   |
| [View Details]  [Register Now]                                        |
+-----------------------------------------------------------------------+
```

### C. Event Details (`/events/:id`) & Registration (`/registration/:id`)
- Two-column layout: detailed description, outcomes, coordinator info, and venue details on the left; sticky event metadata summary card (ID, date, time, venue, capacity, deadline, status badge, CTA button) on the right.
- Registration page renders the selected event header card + student input form when `status === "Open"`, or a clear alert banner with links to open events when `status === "Closed"`.

---

## 5. Technology Stack

| Layer | Technology (Phase 1 / Weeks 3–6) | Target Full MERN Extension (Phase 2) | Purpose |
|-------|------------------------------------|--------------------------------------|---------|
| **Presentation (UI)** | Pug Templates, HTML5, CSS3, Bootstrap 5, Bootstrap Icons | React.js + Bootstrap 5 | Responsive, reusable component-based views |
| **Application Server** | Node.js (v22/v26 LTS), Express.js (v5) | Node.js + Express.js REST API | Routing, controllers, middleware, HTTP handling |
| **Data Layer** | Structured JSON files (`data/*.json`) | MongoDB + Mongoose ODM | Decoupled event, announcement, calendar & registration data |
| **Deployment / Hosting** | Netlify (`netlify.toml` + `serverless-http`) | Netlify (frontend/functions) + MongoDB Atlas | Public HTTPS deployment & CI/CD |
| **Version Control** | Git & GitHub | Git & GitHub | Source tracking and automatic redeploy triggers |

---

## 6. MERN Stack Architecture Diagram

```mermaid
flowchart LR
    subgraph Client["Presentation Layer (Browser)"]
        UI["Pug + Bootstrap 5\n(Target: React.js)"]
    end

    subgraph Server["Application Layer (Node.js + Express.js)"]
        R["Routes\n(page/event/registration)"]
        C["Controllers\n(Business Logic)"]
        V["Reusable Views\n(layout + partials)"]
    end

    subgraph Data["Data Layer"]
        D["Structured JSON Store\n(data/events, announcements, calendar)\nTarget: MongoDB Atlas"]
    end

    UI <-->|"HTTP / HTTPS\nRequests & HTML/JSON"| R
    R --> C
    C <-->|"Read / Write"| D
    C --> V
    V -->|"Rendered HTML"| UI
```

---

## 7. Information Flow (Student Event Lookup & Registration)

```mermaid
sequenceDiagram
    actor S as Student
    participant B as Web Browser
    participant E as Express Router & Controller
    participant M as Data Layer (events.json / DB)

    S->>B: Clicks "View Details" on Workshop
    B->>E: GET /events/EVT-2026-001
    E->>M: Find event by ID
    alt Event Found
        M-->>E: Event object (status: Open)
        E-->>B: 200 OK — event-details.pug
        S->>B: Clicks "Register Now" & fills form
        B->>E: POST /registration/EVT-2026-001
        E->>M: Verify status === Open & validate input
        E-->>B: 200 OK — Registration Confirmation + Ref ID
    else Event Not Found
        M-->>E: null
        E-->>B: 404 Not Found — error.pug (shared layout)
    end
```

---

## 8. Hardware Architecture (Departmental vs. University-Wide)

| Environment | Compute | Memory / Storage | Network & Security | Capacity |
|-------------|---------|------------------|--------------------|----------|
| **Local Development (Week 3–6)** | Dual-core laptop/PC | 8 GB RAM, 10 GB disk | `127.0.0.1:3000` (HTTP) | Single developer testing |
| **Initial Departmental Deployment** | Netlify Serverless Functions / 1 vCPU VM | 1 GB RAM, 20 GB SSD / Cloud JSON or Atlas M0 | Automatic HTTPS (TLS 1.3), CDN | 500–2,000 students (CET/CSE) |
| **University-Wide Expansion (SRMIST)** | Auto-scaling Node.js containers behind Load Balancer + Global CDN | 4–16 GB RAM per node, Managed MongoDB Cluster (Replica Set) | WAF, HTTPS/TLS, RBAC, Automated Daily Backups | 50,000+ students across campuses |

---

## 9. Staged 6-Week Development Plan

| Stage | Week | Deliverable | Status |
|-------|------|-------------|--------|
| Planning | **Week 1** | Problem identification, stakeholder analysis, initial proposal | Completed |
| Design | **Week 2** | Consolidated SRS, wireframes, MERN & hardware architecture | Completed |
| Foundation | **Week 3** | Node.js + Express.js initial web server on port 3000 | Completed |
| Frontend | **Week 4** | Pug templates, reusable partials, Bootstrap 5 responsive UI, SRM assets | Completed |
| Structure | **Week 5** | Modular MVC routing, controllers, full multi-page navigation & 404 page | Completed |
| Dynamic & Deploy | **Week 6** | Data decoupling (`data/`), dynamic conditional registration, Netlify deployment config | Completed |

---

## 10. Approval & Sign-Off

This consolidated SRS and architectural design document establishes the baseline blueprint for the implementation of **CampusConnect — SRMIST** across Weeks 3–6. All core functional requirements, non-functional standards, interface structures, and deployment constraints are satisfied by the implemented application repository.
