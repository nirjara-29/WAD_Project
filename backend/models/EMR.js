const mongoose = require('mongoose');

const emrSchema = new mongoose.Schema({
    patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
    doctor: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor', required: true },
    appointment: { type: mongoose.Schema.Types.ObjectId, ref: 'Appointment' },
    diagnosis: { type: String, required: true },
    prescriptions: [{
        medicineName: { type: String, required: true },
        dosage: { type: String, required: true }, // e.g., '1-0-1'
        duration: { type: String, required: true } // e.g., '5 days'
    }],
    documentUrls: [{ type: String }], // Paths to uploaded files
    notes: { type: String }
}, { timestamps: true });

const EMR = mongoose.model('EMR', emrSchema);
module.exports = EMR;
