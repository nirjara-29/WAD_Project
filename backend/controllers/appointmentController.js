const Appointment = require('../models/Appointment');
const Doctor = require('../models/Doctor');
const Patient = require('../models/Patient');

// @desc    Get appointments
// @route   GET /api/appointments
// @access  Private
const getAppointments = async (req, res) => {
    try {
        let appointments;
        if (req.user.role === 'Admin') {
            appointments = await Appointment.find()
                .populate({ path: 'patient', populate: { path: 'user', select: 'name email' } })
                .populate({ path: 'doctor', populate: { path: 'user', select: 'name email' } });
        } else if (req.user.role === 'Doctor') {
            const doctor = await Doctor.findOne({ user: req.user._id });
            if(doctor){
                appointments = await Appointment.find({ doctor: doctor._id })
                    .populate({ path: 'patient', populate: { path: 'user', select: 'name email' } })
                    .populate({ path: 'doctor', populate: { path: 'user', select: 'name email' } });
            } else {
                appointments = [];
            }
        } else if (req.user.role === 'Patient') {
            const patient = await Patient.findOne({ user: req.user._id });
             if(patient){
                appointments = await Appointment.find({ patient: patient._id })
                    .populate({ path: 'patient', populate: { path: 'user', select: 'name email' } })
                    .populate({ path: 'doctor', populate: { path: 'user', select: 'name email' } });
            } else {
                appointments = [];
            }
        }
        res.json(appointments);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Book an appointment
// @route   POST /api/appointments
// @access  Private (Patient, Admin)
const bookAppointment = async (req, res) => {
    try {
        const { doctorId, date, timeSlot, reasonForVisit } = req.body;

        let patientId = req.body.patientId;
        
        if (req.user.role === 'Patient') {
            let patient = await Patient.findOne({ user: req.user._id });
            // Auto-create patient profile if it's missing (e.g., from old registrations)
            if (!patient) {
                patient = await Patient.create({ user: req.user._id });
            }
            patientId = patient._id;
        }

        const appointment = new Appointment({
            patient: patientId,
            doctor: doctorId,
            date,
            timeSlot,
            reasonForVisit
        });

        const createdAppointment = await appointment.save();
        res.status(201).json(createdAppointment);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Update appointment status
// @route   PUT /api/appointments/:id/status
// @access  Private (Doctor, Admin)
const updateAppointmentStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const appointment = await Appointment.findById(req.params.id);

        if (!appointment) {
            return res.status(404).json({ message: 'Appointment not found' });
        }

        // Only Doctor of this appointment or Admin can update
        if (req.user.role === 'Doctor') {
            const doctor = await Doctor.findOne({ user: req.user._id });
            if (appointment.doctor.toString() !== doctor._id.toString()) {
                return res.status(403).json({ message: 'Not authorized' });
            }
        }

        appointment.status = status;
        const updatedAppointment = await appointment.save();
        res.json(updatedAppointment);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

module.exports = { getAppointments, bookAppointment, updateAppointmentStatus };
