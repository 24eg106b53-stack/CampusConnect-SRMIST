const express = require('express');
const router = express.Router();
const pageController = require('../controllers/pageController');

router.get('/', pageController.homePage);
router.get('/about', pageController.aboutPage);
router.get('/academics', pageController.academicsPage);
router.get('/research', pageController.researchPage);
router.get('/campus-life', pageController.campusLifePage);
router.get('/announcements', pageController.announcementsPage);
router.get('/calendar', pageController.calendarPage);
router.get('/calendar/export.ics', pageController.exportCalendarIcs);
router.get('/student-services', pageController.studentServicesPage);
router.get('/contact', pageController.contactPage);
router.post('/contact', pageController.submitContactForm);

module.exports = router;
