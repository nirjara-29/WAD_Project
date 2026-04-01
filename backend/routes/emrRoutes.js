const express = require('express');
const router = express.Router();
const { getEMRsByPatient, createEMR } = require('../controllers/emrController');
const { protect, authorize } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.route('/patient/:patientId')
    .get(protect, getEMRsByPatient);

router.route('/')
    .post(protect, authorize('Doctor', 'Admin'), upload.array('documents', 5), createEMR);

module.exports = router;
