const express = require('express');
const router = express.Router();
const eventController = require('../controllers/eventController');

router.get('/', eventController.listEvents);
router.get('/api/list', eventController.apiListEvents);
router.get('/:id', eventController.eventDetails);

module.exports = router;
