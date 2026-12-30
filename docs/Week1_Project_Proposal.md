# Week 1: Identification of the Problem for Developing a Full-Stack Web Application

**Project Title:** CampusConnect — Academic Events and Student Registration Management System  
**Institution:** SRM Institute of Science and Technology (SRMIST), Kattankulathur, Chennai  
**Course / Phase:** Full-Stack Web Development (MERN Stack) — Week 1  
**Name:** ________________________  
**Register / Roll No.:** ________________________  
**Department:** Computer Science and Engineering (CSE)  

---

## Aim

To identify a real-world problem, understand user requirements, and establish the need for a full-stack web application by applying the fundamental concepts of the World Wide Web (WWW), HTTP, HTTPS, two-tier, and multi-tier web application architectures.

---

## 1. Problems with the Existing Academic Activity Announcement and Registration Process

At a large multi-disciplinary campus like **SRM Institute of Science and Technology (SRMIST), Kattankulathur**—spanning Engineering & Technology, Medicine & Health Sciences, Science & Humanities, Management, Law, and Architecture—hundreds of technical workshops, seminars, hackathons, guest lectures, and certification programmes take place every semester. Currently, these activities rely on fragmented channels:

| # | Current Practice | Operational Problem | Impact on Students & Faculty |
|---|------------------|---------------------|------------------------------|
| 1 | Physical noticeboards & corridor posters | Limited visibility; outdated posters stay up past deadlines | Students from distant blocks/hostels miss registration windows |
| 2 | Scattered email blasts & WhatsApp/Telegram groups | Messages get buried; duplicate forwards cause confusion | Low discoverability and missed deadline reminders |
| 3 | Standalone Google Forms / spreadsheets | No centralized catalog or real-time seat limit tracking | Over-registration beyond lab/auditorium capacity (e.g., Tech Park labs, TP Ganesan Auditorium) |
| 4 | Manual attendance & spreadsheet merging | Coordinators manually verify register numbers, departments, and emails | High error rate, slow reporting, and administrative overhead |
| 5 | No single source of truth | Event changes (venue shift, deadline extension, closure) are hard to propagate | Students arrive at wrong venues or try registering for closed events |

---

## 2. Identification of Users and Their Individual Needs

| User Role | Primary Users | Individual Needs |
|-----------|--------------|------------------|
| **Students** | UG, PG, and PhD scholars across SRMIST departments | Browse upcoming events in one place; filter by category/department; view complete event details (date, time, venue, coordinator, seats, deadline); check Academic Calendar; register online within seconds; receive immediate confirmation; see clearly whether registration is Open or Closed. |
| **Faculty Members** | Professors, research guides, and department heads | Track departmental workshops, research seminars, and guest lectures; check academic calendar milestones and cycle test overlaps; share direct event URLs with students; monitor academic community achievements. |
| **Activity Coordinators** | Faculty event leads and technical club conveners | Publish accurate event records (ID, category, department, venue, capacity, deadline, coordinator); toggle registration status (`Open` / `Closed`); maintain seat caps; access structured registration lists for certificates and attendance. |
| **University Management / Admin** | Deans, HODs, and CampusConnect administrators | View centralized announcements across all faculties; enforce data consistency and branding; scale the portal across all SRMIST schools and campuses. |

---

## 3. Essential Facilities Required

### For Students
- Responsive homepage with university announcements and upcoming academic events
- Searchable and category-filterable Academic Events catalog (Technical Workshops, Seminars, Hackathons, Guest Lectures, Certification Programmes)
- Dedicated Event Details page accessible via unique shareable URL (`/events/:id`)
- Interactive Academic Calendar (Odd & Even Semester 2025–2026)
- Streamlined online Student Registration form (conditional on `Open` status)
- Student Services hub and Contact directory

### For Faculty Members
- Unified department-wise Academics and Research showcase
- Consolidated News & Announcements feed
- Easy sharing of event links (`/events/:id`) during lectures or mentoring sessions
- Clear schedule visibility to avoid conflicts with assessments or laboratory sessions

### For Activity Coordinators
- Structured data schema separating event records from presentation templates
- Support for event lifecycle states (`Open` / `Closed`) without editing HTML/views
- Registration deadline and maximum participation capacity tracking
- Graceful error handling when an invalid or discontinued event URL is requested

---

## 4. Information to Be Maintained

### A. Academic Event Record
| Field | Description | Example |
|-------|-------------|---------|
| Event ID | Unique identifier | `EVT-2026-001` |
| Event Name | Official title | Full-Stack MERN Development Workshop |
| Event Category | Classification | Technical Workshop / Seminar / Hackathon / Guest Lecture / Certification Programme |
| Organizing Department | Hosting SRMIST school/department | Department of Computer Science & Engineering |
| Event Description | Detailed overview, prerequisites, outcomes | Hands-on 2-day workshop covering Node.js, Express, MongoDB, and React |
| Date | Scheduled event date(s) | 18 Jan 2026 |
| Time | Start and end timing | 09:30 AM – 04:30 PM |
| Venue | Building and hall | Tech Park – Ramanujam Hall (TP-402) |
| Event Coordinator | Faculty point of contact & email | Dr. Karthik Subramanian |
| Maximum Participation Capacity | Total seats available | 120 |
| Registration Deadline | Last date to register | 15 Jan 2026 |
| Registration Status | Current enrollment state | `Open` / `Closed` |

### B. Student Registration Record
- Student Full Name
- Register / Hall-Ticket Number (e.g., `RA2311003010123`)
- Department / Programme
- Official University Email (`@srmist.edu.in`)
- Phone Number (optional)
- Selected Event ID & Event Name
- Submission Timestamp & Confirmation Reference ID

### C. University Announcements & Calendar Entries
- Announcement ID, Title, Category, Summary, Publish Date, Priority, Related Link
- Calendar Entry ID, Date / Range, Semester (`Odd` / `Even`), Type (`Academic`, `Exam`, `Event`, `Holiday`), Description

---

## 5. Cross-Device Access Without Separate Software Installation

Students and faculty use laptops (Windows/macOS/Linux), tablets, and smartphones (Android/iOS). **CampusConnect** eliminates platform-specific apps by operating as a **web-based application on the World Wide Web (WWW)**:

- Accessible directly through any modern browser (Chrome, Edge, Safari, Firefox) via a single URL.
- **Zero installation or manual updates:** Server-side updates are instantly visible to all users upon page refresh.
- **Responsive UI with Bootstrap 5:** Grid layout, collapsible navigation bar, fluid cards, and mobile-friendly tables adapt cleanly across desktop (≥ 1200 px), tablet (768–1199 px), and mobile (< 768 px) screens.

---

## 6. Request-Response Flow (WWW Client-Server Model)

```mermaid
sequenceDiagram
    actor User as Student / Faculty Browser
    participant Net as Internet / Campus Network (HTTPS)
    participant App as Node.js + Express.js Server
    participant Data as Data Layer (JSON / MongoDB)

    User->>Net: GET /events/EVT-2026-001
    Net->>App: HTTP Request routed to eventController
    App->>Data: Fetch event record by Event ID
    Data-->>App: Return event metadata + status
    App-->>App: Render Pug template + Bootstrap layout
    App->>Net: HTTP 200 OK (Rendered HTML + CSS/JS/Images)
    Net-->>User: Display responsive Event Details webpage
```

---

## 7. Secure Communication Approach: HTTP vs. HTTPS

Because student registration exchanges personally identifiable information (name, register number, university email, phone number), **HTTPS (HTTP over TLS 1.3)** is essential for production deployment:

| Criterion | HTTP | HTTPS (TLS-Encrypted) |
|-----------|------|-----------------------|
| Data in transit | Plaintext — readable by packet sniffers | Encrypted — unreadable to eavesdroppers |
| Integrity | Vulnerable to tampering / injection | Cryptographically protected against modification |
| Server authentication | None (risk of phishing/spoofing) | Verified digital SSL/TLS certificate |
| Production suitability | Local development only (`127.0.0.1:3000`) | **Mandatory** for deployed CampusConnect (e.g., Netlify automatic HTTPS) |

---

## 8. Comparison of Web Application Architectures

| Architecture | Structure | Scalability for SRMIST | Maintainability | Suitability |
|--------------|-----------|------------------------|-----------------|-------------|
| **Two-Tier** | Client ↔ Database directly | Low; tight coupling and database credentials exposed | Difficult to update business rules across devices | Not suitable for university-wide portal |
| **Three-Tier (MVC)** | Presentation Layer ↔ Application/API Layer (Node/Express) ↔ Data Layer (JSON/MongoDB) | **High**; each tier scales independently | **High**; clean separation of routes, controllers, views, and data | **Recommended for CampusConnect** |
| **Multi-Tier / Cloud-Native** | CDN/Static Edge + Serverless/App Servers + Managed DB + Notification/Auth Microservices | Very High (multi-campus support: KTR, Ramapuram, Vadapalani, NCR, AP) | High with CI/CD pipelines | Target future expansion phase |

---

## 9. Objectives, Initial Scope, and Expected Benefits

### Objectives
1. Centralize all SRMIST academic event announcements, details, and calendar schedules on a single responsive web portal.
2. Provide instant, error-free online student registration with automatic enforcement of `Open`/`Closed` status.
3. Implement clean MVC architecture enabling effortless updates and future MongoDB/React expansion.
4. Deploy CampusConnect on a publicly accessible HTTPS URL via Netlify.

### Initial Scope (Weeks 1–6)
- Problem identification, SRS, and architectural design (Weeks 1–2)
- Node.js + Express.js backend server, Pug templates, Bootstrap 5 responsive frontend (Weeks 3–4)
- Modular routing, controllers, dynamic data separation, error handling, academic calendar, and Netlify deployment (Weeks 5–6)
- *Out of scope for Phase 1 (planned Phase 2):* OAuth/SSO student login, email/SMS reminders, QR-code attendance check-in, and automated e-certificates.

### Expected Benefits
- **For Students:** Zero missed events, mobile-friendly browsing, single-click registration.
- **For Coordinators:** Eliminates manual spreadsheets, enforces deadlines/capacity cleanly, reduces communication overhead.
- **For SRMIST:** Consistent digital branding, data transparency across departments, scalable foundation for full campus ERP integration.

---

## Result

The operational challenges of SRMIST's manual academic event announcement and registration workflow were analyzed, stakeholder requirements were documented, and a secure, three-tier MVC full-stack web architecture (**CampusConnect**) was proposed for progressive implementation across Weeks 2–6.
