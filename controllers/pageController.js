const {
  getUniversity,
  getEvents,
  getAnnouncements,
  getCalendarEntries
} = require('../models/dataStore');

exports.homePage = (req, res) => {
  const university = getUniversity();
  const announcements = getAnnouncements().slice(0, 4);
  const events = getEvents();
  const upcomingEvents = events.filter((e) => e.status === 'Open').slice(0, 3);

  res.render('home', {
    title: 'Home',
    university,
    announcements,
    upcomingEvents,
    stats: {
      totalEvents: events.length,
      openEvents: events.filter((e) => e.status === 'Open').length,
      departments: university.departments.length,
      totalSeats: events.reduce((sum, e) => sum + e.capacity, 0)
    }
  });
};

exports.aboutPage = (req, res) => {
  res.render('about', {
    title: 'About Us',
    university: getUniversity()
  });
};

exports.academicsPage = (req, res) => {
  res.render('academics', {
    title: 'Academics',
    university: getUniversity()
  });
};

exports.researchPage = (req, res) => {
  res.render('research', {
    title: 'Research',
    university: getUniversity()
  });
};

exports.campusLifePage = (req, res) => {
  res.render('campus-life', {
    title: 'Campus Life',
    university: getUniversity(),
    announcements: getAnnouncements().slice(0, 3)
  });
};

exports.announcementsPage = (req, res) => {
  const category = req.query.category || 'All';
  const allAnnouncements = getAnnouncements();
  const categories = ['All', ...new Set(allAnnouncements.map((a) => a.category))];
  const announcements =
    category === 'All'
      ? allAnnouncements
      : allAnnouncements.filter((a) => a.category.toLowerCase() === category.toLowerCase());

  res.render('announcements', {
    title: 'News & Announcements',
    announcements,
    categories,
    selectedCategory: category
  });
};

exports.calendarPage = (req, res) => {
  const semester = req.query.semester || 'All';
  const type = req.query.type || 'All';
  const allEntries = getCalendarEntries();
  const types = ['All', ...new Set(allEntries.map((entry) => entry.type))];

  const filteredEntries = allEntries.filter((entry) => {
    const matchSem = semester === 'All' || entry.semester === semester;
    const matchType = type === 'All' || entry.type.toLowerCase() === type.toLowerCase();
    return matchSem && matchType;
  });

  res.render('calendar', {
    title: 'Academic Calendar',
    entries: filteredEntries,
    allEntries,
    types,
    selectedSemester: semester,
    selectedType: type
  });
};

exports.exportCalendarIcs = (req, res) => {
  const entries = getCalendarEntries();
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//SRMIST CampusConnect//Academic Calendar 2025-2026//EN',
    'CALSCALE:GREGORIAN',
    'X-WR-CALNAME:SRMIST CampusConnect Calendar 2025-2026'
  ];

  entries.forEach((entry) => {
    const start = entry.date.replace(/-/g, '');
    const endDateObj = new Date((entry.endDate || entry.date) + 'T00:00:00Z');
    endDateObj.setUTCDate(endDateObj.getUTCDate() + 1);
    const end = endDateObj.toISOString().slice(0, 10).replace(/-/g, '');
    lines.push(
      'BEGIN:VEVENT',
      `UID:${entry.id}@campusconnect.srmist.edu.in`,
      `DTSTART;VALUE=DATE:${start}`,
      `DTEND;VALUE=DATE:${end}`,
      `SUMMARY:[${entry.type}] ${entry.title}`,
      `DESCRIPTION:${entry.description.replace(/\n/g, ' ')}`,
      'LOCATION:SRMIST Kattankulathur, Chennai',
      'END:VEVENT'
    );
  });

  lines.push('END:VCALENDAR');
  res.setHeader('Content-Type', 'text/calendar; charset=utf-8');
  res.setHeader('Content-Disposition', 'attachment; filename="SRMIST_Academic_Calendar_2025_2026.ics"');
  res.send(lines.join('\r\n'));
};

exports.studentServicesPage = (req, res) => {
  res.render('student-services', {
    title: 'Student Services',
    university: getUniversity()
  });
};

exports.contactPage = (req, res) => {
  res.render('contact', {
    title: 'Contact Us',
    university: getUniversity(),
    submitted: false,
    formData: {}
  });
};

exports.submitContactForm = (req, res) => {
  const { name = '', email = '', department = '', message = '' } = req.body || {};
  const errors = [];

  if (!name.trim()) errors.push('Please enter your full name.');
  if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.push('Please enter a valid email address.');
  }
  if (!message.trim()) errors.push('Please enter your inquiry message.');

  if (errors.length > 0) {
    return res.status(400).render('contact', {
      title: 'Contact Us',
      university: getUniversity(),
      submitted: false,
      errors,
      formData: { name, email, department, message }
    });
  }

  return res.render('contact', {
    title: 'Contact Us',
    university: getUniversity(),
    submitted: true,
    referenceId: 'SRM-INQ-' + Math.floor(1000 + Math.random() * 9000),
    formData: { name, email, department, message }
  });
};
