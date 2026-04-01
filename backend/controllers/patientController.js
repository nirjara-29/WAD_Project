const Patient = require('../models/Patient');
const User = require('../models/User');

// @desc    Get all patients
// @route   GET /api/patients
// @access  Private (Admin, Doctor)
const getPatients = async (req, res) => {
    try {
        const patients = await Patient.find().populate('user', 'name email');
        res.json(patients);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Get patient by ID
// @route   GET /api/patients/:id
// @access  Private
const getPatientById = async (req, res) => {
    try {
        const patient = await Patient.findById(req.params.id).populate('user', 'name email');
        if (patient) {
            res.json(patient);
        } else {
            res.status(404).json({ message: 'Patient not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Create patient profile
// @route   POST /api/patients
// @access  Private
const createPatient = async (req, res) => {
    try {
        const { age, gender, contactNumber, address, bloodGroup, medicalHistory } = req.body;
        
        const patientExists = await Patient.findOne({ user: req.user._id });
        if (patientExists) {
            return res.status(400).json({ message: 'Patient profile already exists for this user' });
        }

        const patient = new Patient({
            user: req.user._id,
            age,
            gender,
            contactNumber,
            address,
            bloodGroup,
            medicalHistory
        });

        const createdPatient = await patient.save();
        res.status(201).json(createdPatient);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Update patient profile
// @route   PUT /api/patients/:id
// @access  Private
const updatePatient = async (req, res) => {
    try {
        const patient = await Patient.findById(req.params.id);

        if (patient) {
            // Check if user is the patient themselves or an admin
            if (patient.user.toString() !== req.user._id.toString() && req.user.role !== 'Admin') {
                return res.status(403).json({ message: 'Not authorized to update this profile' });
            }

            patient.age = req.body.age || patient.age;
            patient.gender = req.body.gender || patient.gender;
            patient.contactNumber = req.body.contactNumber || patient.contactNumber;
            patient.address = req.body.address || patient.address;
            patient.bloodGroup = req.body.bloodGroup || patient.bloodGroup;
            patient.medicalHistory = req.body.medicalHistory || patient.medicalHistory;

            const updatedPatient = await patient.save();
            res.json(updatedPatient);
        } else {
            res.status(404).json({ message: 'Patient not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

module.exports = { getPatients, getPatientById, createPatient, updatePatient };
