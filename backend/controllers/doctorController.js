const Doctor = require('../models/Doctor');
const User = require('../models/User');

// @desc    Get all doctors
// @route   GET /api/doctors
// @access  Public
const getDoctors = async (req, res) => {
    try {
        const doctors = await Doctor.find().populate('user', 'name email');
        res.json(doctors);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Get doctor by ID
// @route   GET /api/doctors/:id
// @access  Public
const getDoctorById = async (req, res) => {
    try {
        const doctor = await Doctor.findById(req.params.id).populate('user', 'name email');
        if (doctor) {
            res.json(doctor);
        } else {
            res.status(404).json({ message: 'Doctor not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Create doctor profile
// @route   POST /api/doctors
// @access  Private (Doctor, Admin)
const createDoctor = async (req, res) => {
    try {
        const { specialization, experienceYears, contactNumber, consultationFee, availableDays, availableTimeSlots } = req.body;
        
        const doctorExists = await Doctor.findOne({ user: req.user._id });
        if (doctorExists) {
            return res.status(400).json({ message: 'Doctor profile already exists for this user' });
        }

        const doctor = new Doctor({
            user: req.user._id,
            specialization,
            experienceYears,
            contactNumber,
            consultationFee,
            availableDays,
            availableTimeSlots
        });

        const createdDoctor = await doctor.save();
        res.status(201).json(createdDoctor);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Update doctor profile
// @route   PUT /api/doctors/:id
// @access  Private (Doctor, Admin)
const updateDoctor = async (req, res) => {
    try {
        const doctor = await Doctor.findById(req.params.id);

        if (doctor) {
            if (doctor.user.toString() !== req.user._id.toString() && req.user.role !== 'Admin') {
                return res.status(403).json({ message: 'Not authorized to update this profile' });
            }

            doctor.specialization = req.body.specialization || doctor.specialization;
            doctor.experienceYears = req.body.experienceYears || doctor.experienceYears;
            doctor.contactNumber = req.body.contactNumber || doctor.contactNumber;
            doctor.consultationFee = req.body.consultationFee || doctor.consultationFee;
            doctor.availableDays = req.body.availableDays || doctor.availableDays;
            doctor.availableTimeSlots = req.body.availableTimeSlots || doctor.availableTimeSlots;

            const updatedDoctor = await doctor.save();
            res.json(updatedDoctor);
        } else {
            res.status(404).json({ message: 'Doctor not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

module.exports = { getDoctors, getDoctorById, createDoctor, updateDoctor };
