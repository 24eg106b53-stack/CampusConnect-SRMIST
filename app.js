const express = require('express');
const fs = require('fs');
const path = require('path');
const pug = require('pug');

const pageRoutes = require('./routes/pageRoutes');
const eventRoutes = require('./routes/eventRoutes');
const registrationRoutes = require('./routes/registrationRoutes');
const { getUniversity } = require('./models/dataStore');

const app = express();

function resolveDir(folder) {
  const candidates = [
    path.resolve(__dirname, folder),
    path.resolve(process.cwd(), folder),
    path.resolve(__dirname, '..', '..', folder)
  ];
  return candidates.find((p) => fs.existsSync(p)) || candidates[0];
}

// View engine setup (explicitly bound for Netlify serverless bundling compatibility)
app.engine('pug', pug.__express);
app.set('view engine', 'pug');
app.set('views', resolveDir('views'));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(resolveDir('public')));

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
