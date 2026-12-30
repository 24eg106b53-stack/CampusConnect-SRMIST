const express = require('express');
const router = express.Router();
const registrationController = require('../controllers/registrationController');

router.get('/', registrationController.registrationForm);
router.post('/', registrationController.submitRegistration);
router.get('/:id', registrationController.registrationForm);
router.post('/:id', registrationController.submitRegistration);

module.exports = router;
