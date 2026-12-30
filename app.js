const express = require('express');
const path = require('path');

const pageRoutes = require('./routes/pageRoutes');
const eventRoutes = require('./routes/eventRoutes');
const registrationRoutes = require('./routes/registrationRoutes');
const { getUniversity } = require('./models/dataStore');

const app = express();

// View engine setup (Pug)
app.set('view engine', 'pug');
app.set('views', path.resolve(__dirname, 'views'));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.resolve(__dirname, 'public')));

// Shared template locals
app.use((req, res, next) => {
  res.locals.university = getUniversity();
  res.locals.currentPath = req.path;
  res.locals.currentYear = new Date().getFullYear();
  next();
});

// Modular Routes (Week 5 MVC organization)
app.use('/', pageRoutes);
app.use('/events', eventRoutes);
app.use('/registration', registrationRoutes);

// 404 Error Handler (Express 5 compatible)
app.use((req, res) => {
  res.status(404).render('error', {
    title: 'Page Not Found',
    statusCode: 404,
    heading: 'Page Not Found',
    message: `The requested page "${req.originalUrl}" does not exist on CampusConnect.`,
    ctaText: 'Back to Home',
    ctaLink: '/'
  });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('CampusConnect Server Error:', err);
  res.status(500).render('error', {
    title: 'Server Error',
    statusCode: 500,
    heading: 'Something Went Wrong',
    message: 'An unexpected error occurred while processing your request. Please try again later.',
    ctaText: 'Return Home',
    ctaLink: '/'
  });
});

module.exports = app;
