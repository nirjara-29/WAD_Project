const EMR = require('../models/EMR');
const Doctor = require('../models/Doctor');
const Patient = require('../models/Patient');

// @desc    Get EMRs for a patient
// @route   GET /api/emr/patient/:patientId
// @access  Private (Patient, Doctor, Admin)
const getEMRsByPatient = async (req, res) => {
    try {
        const emrs = await EMR.find({ patient: req.params.patientId })
            .populate({ path: 'doctor', populate: { path: 'user', select: 'name email' } })
            .populate('appointment');
            
        res.json(emrs);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Create EMR record
// @route   POST /api/emr
// @access  Private (Doctor, Admin)
const createEMR = async (req, res) => {
    try {
        const { patientId, appointmentId, diagnosis, prescriptions, notes } = req.body;
        
        let doctorId = req.body.doctorId;

        if (req.user.role === 'Doctor') {
            const doctor = await Doctor.findOne({ user: req.user._id });
            doctorId = doctor._id;
        }

        const documentUrls = req.files ? req.files.map(file => `/${file.path.replace(/\\/g, '/')}`) : [];

        const emr = new EMR({
            patient: patientId,
            doctor: doctorId,
            appointment: appointmentId,
            diagnosis,
            prescriptions: prescriptions ? JSON.parse(prescriptions) : [],
            documentUrls,
            notes
        });

        const createdEMR = await emr.save();
        res.status(201).json(createdEMR);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

module.exports = { getEMRsByPatient, createEMR };
