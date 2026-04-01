const express = require('express');
const router = express.Router();
const { getDoctors, getDoctorById, createDoctor, updateDoctor } = require('../controllers/doctorController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.route('/')
    .get(getDoctors)
    .post(protect, authorize('Doctor', 'Admin'), createDoctor);

router.route('/:id')
    .get(getDoctorById)
    .put(protect, authorize('Doctor', 'Admin'), updateDoctor);

module.exports = router;
