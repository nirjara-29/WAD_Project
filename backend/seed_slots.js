const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '.env') });

const Doctor = require('./models/Doctor');

const seedSlots = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected to seed slots...');

        const defaultSlots = ["09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM"];
        const defaultDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

        const result = await Doctor.updateMany(
            { $or: [{ availableTimeSlots: { $exists: false } }, { availableTimeSlots: { $size: 0 } }] },
            { 
                $set: { 
                    availableTimeSlots: defaultSlots,
                    availableDays: defaultDays
                } 
            }
        );

        console.log(`Updated ${result.modifiedCount} doctors with default slots.`);
        process.exit(0);
    } catch (error) {
        console.error('Error seeding slots:', error);
        process.exit(1);
    }
};

seedSlots();
