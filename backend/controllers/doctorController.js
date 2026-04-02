const Doctor = require('../models/Doctor');
const User = require('../models/User');
const Appointment = require('../models/Appointment');
const Patient = require('../models/Patient');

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
            availableDays: availableDays || ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
            availableTimeSlots: availableTimeSlots || ["09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM"]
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

// @desc    Get doctor stats for dashboard
// @route   GET /api/doctors/stats
// @access  Private (Doctor)
const getDoctorStats = async (req, res) => {
    try {
        const doctor = await Doctor.findOne({ user: req.user._id });
        if (!doctor) {
            return res.status(404).json({ message: 'Doctor profile not found' });
        }

        const appointments = await Appointment.find({ doctor: doctor._id });
        
        const todayStr = new Date().toISOString().split('T')[0];
        
        const appointmentsToday = appointments.filter(a => a.date.toISOString().split('T')[0] === todayStr).length;
        const pendingApprovals = appointments.filter(a => a.status === 'Pending').length;
        const totalPatients = new Set(appointments.map(a => a.patient.toString())).size;

        res.json({
            appointmentsToday,
            pendingApprovals,
            totalPatients
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Get my doctor profile
// @route   GET /api/doctors/profile
// @access  Private (Doctor)
const getMyProfile = async (req, res) => {
    try {
        const doctor = await Doctor.findOne({ user: req.user._id }).populate('user', 'name email');
        if (doctor) {
            res.json(doctor);
        } else {
            res.status(404).json({ message: 'Doctor profile not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Update my doctor profile
// @route   PUT /api/doctors/profile
// @access  Private (Doctor)
const updateMyProfile = async (req, res) => {
    try {
        const doctor = await Doctor.findOne({ user: req.user._id });

        if (doctor) {
            doctor.specialization = req.body.specialization || doctor.specialization;
            doctor.experienceYears = req.body.experienceYears !== undefined ? req.body.experienceYears : doctor.experienceYears;
            doctor.contactNumber = req.body.contactNumber || doctor.contactNumber;
            doctor.consultationFee = req.body.consultationFee !== undefined ? req.body.consultationFee : doctor.consultationFee;
            if (req.body.availableDays) doctor.availableDays = req.body.availableDays;
            if (req.body.availableTimeSlots) doctor.availableTimeSlots = req.body.availableTimeSlots;

            const updatedDoctor = await doctor.save();
            res.json(updatedDoctor);
        } else {
            res.status(404).json({ message: 'Doctor profile not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

module.exports = { getDoctors, getDoctorById, createDoctor, updateDoctor, getDoctorStats, getMyProfile, updateMyProfile };
