const { getEvents, getEventById } = require('../models/dataStore');

// In-memory store for demo submissions (safe on read-only serverless environments like Netlify)
const recentRegistrations = [];

exports.registrationForm = (req, res) => {
  const events = getEvents();
  const requestedId = req.params.id || req.query.eventId || null;
  let selectedEvent = null;

  if (requestedId) {
    selectedEvent = getEventById(requestedId);
    if (!selectedEvent) {
      return res.status(404).render('error', {
        title: 'Event Unavailable',
        statusCode: 404,
        heading: 'Cannot Open Registration — Event Not Found',
        message: `No academic event matches ID "${requestedId}". Please select a valid event from the Academic Events catalog.`,
        ctaText: 'View Available Events',
        ctaLink: '/events'
      });
    }
  } else {
    selectedEvent = events.find((e) => e.status === 'Open') || events[0] || null;
  }

  return res.render('registration', {
    title: 'Student Registration',
    events,
    selectedEvent,
    errors: [],
    confirmation: null,
    formData: {}
  });
};

exports.submitRegistration = (req, res) => {
  const events = getEvents();
  const {
    studentName = '',
    registerNumber = '',
    department = '',
    yearOfStudy = '',
    email = '',
    phone = '',
    eventId = ''
  } = req.body || {};

  const targetEventId = req.params.id || eventId;
  const selectedEvent = getEventById(targetEventId);

  if (!selectedEvent) {
    return res.status(404).render('error', {
      title: 'Event Unavailable',
      statusCode: 404,
      heading: 'Registration Failed — Event Not Found',
      message: `The requested academic event ("${targetEventId}") is unavailable. No registration was recorded.`,
      ctaText: 'Return to Events',
      ctaLink: '/events'
    });
  }

  if (selectedEvent.status !== 'Open') {
    return res.status(400).render('registration', {
      title: 'Registration Closed',
      events,
      selectedEvent,
      errors: [`Registration for "${selectedEvent.name}" is currently CLOSED.`],
      confirmation: null,
      formData: { studentName, registerNumber, department, yearOfStudy, email, phone, eventId: selectedEvent.id }
    });
  }

  const errors = [];
  if (studentName.trim().length < 2) errors.push('Please enter the student full name.');
  if (registerNumber.trim().length < 5) {
    errors.push('Please enter a valid SRMIST Register / Hall-Ticket Number (e.g., RA2311003010123).');
  }
  if (!department.trim()) errors.push('Please select your department.');
  if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.push('Please enter a valid email address.');
  }

  if (errors.length > 0) {
    return res.status(400).render('registration', {
      title: 'Student Registration',
      events,
      selectedEvent,
      errors,
      confirmation: null,
      formData: { studentName, registerNumber, department, yearOfStudy, email, phone, eventId: selectedEvent.id }
    });
  }

  const confirmation = {
    referenceId: `SRM-CC-2026-${Math.floor(1000 + Math.random() * 9000)}`,
    studentName: studentName.trim(),
    registerNumber: registerNumber.trim().toUpperCase(),
    department: department.trim(),
    yearOfStudy: yearOfStudy.trim() || 'Not specified',
    email: email.trim().toLowerCase(),
    phone: phone.trim() || 'Not provided',
    event: selectedEvent,
    submittedAt: new Date().toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short'
    })
  };

  recentRegistrations.unshift(confirmation);
  if (recentRegistrations.length > 50) recentRegistrations.pop();

  return res.render('registration', {
    title: 'Registration Confirmed',
    events,
    selectedEvent,
    errors: [],
    confirmation,
    formData: {}
  });
};
