const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Doctor = require('./models/Doctor');

dotenv.config();

mongoose.connect(process.env.MONGO_URI)
    .then(async () => {
        try {
            console.log("Connected to MongoDB for seeding...");
            
            // Check if test doctor exists
            let doctorUser = await User.findOne({ email: 'doctor@hms.com' });
            
            if (!doctorUser) {
                doctorUser = await User.create({
                    name: "Stephen Strange",
                    email: "doctor@hms.com",
                    password: "password123",
                    role: "Doctor"
                });
                console.log("Created test doctor User account.");
            } else {
                console.log("Doctor User test account already exists.");
            }

            const existingProfile = await Doctor.findOne({ user: doctorUser._id });
            if (!existingProfile) {
                await Doctor.create({ 
                    user: doctorUser._id,
                    specialization: 'Neurology',
                    experienceYears: 15,
                    contactNumber: '123-456-7890',
                    consultationFee: 200,
                    availableDays: ['Monday', 'Wednesday', 'Friday'],
                    availableTimeSlots: ["09:00 AM", "10:00 AM", "11:30 AM", "02:00 PM", "04:30 PM", "06:00 PM"]
                });
                console.log("Created test Doctor Profile with time slots mapped to backend!");
            } else {
                existingProfile.availableTimeSlots = ["09:00 AM", "10:00 AM", "11:30 AM", "02:00 PM", "04:30 PM", "06:00 PM"];
                existingProfile.specialization = "Neurology";
                await existingProfile.save();
                console.log("Updated existing test Doctor Profile with backend time slots.");
            }
            process.exit(0);
        } catch(e) {
            console.error(e);
            process.exit(1);
        }
    });
