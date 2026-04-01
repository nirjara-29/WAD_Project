const express = require('express');
const router = express.Router();
const { getAppointments, bookAppointment, updateAppointmentStatus } = require('../controllers/appointmentController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.route('/')
    .get(protect, getAppointments)
    .post(protect, authorize('Patient', 'Admin'), bookAppointment);

router.route('/:id/status')
    .put(protect, authorize('Doctor', 'Admin'), updateAppointmentStatus);

module.exports = router;
