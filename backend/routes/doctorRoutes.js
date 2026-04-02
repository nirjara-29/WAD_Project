const express = require('express');
const router = express.Router();
const { getDoctors, getDoctorById, createDoctor, updateDoctor, getDoctorStats, getMyProfile, updateMyProfile } = require('../controllers/doctorController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.get('/stats', protect, authorize('Doctor'), getDoctorStats);
router.route('/profile')
    .get(protect, authorize('Doctor'), getMyProfile)
    .put(protect, authorize('Doctor'), updateMyProfile);

router.route('/')
    .get(getDoctors)
    .post(protect, authorize('Doctor', 'Admin'), createDoctor);

router.route('/:id')
    .get(getDoctorById)
    .put(protect, authorize('Doctor', 'Admin'), updateDoctor);

module.exports = router;
