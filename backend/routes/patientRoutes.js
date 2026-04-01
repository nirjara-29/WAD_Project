const express = require('express');
const router = express.Router();
const { getPatients, getPatientById, createPatient, updatePatient } = require('../controllers/patientController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.route('/')
    .get(protect, authorize('Admin', 'Doctor'), getPatients)
    .post(protect, authorize('Patient', 'Admin'), createPatient);

router.route('/:id')
    .get(protect, getPatientById)
    .put(protect, authorize('Patient', 'Admin'), updatePatient);

module.exports = router;
