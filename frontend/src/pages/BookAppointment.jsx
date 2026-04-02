import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';

const BookAppointment = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [doctors, setDoctors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    
    const [formData, setFormData] = useState({
        doctorId: '',
        date: '',
        timeSlot: '',
        reasonForVisit: ''
    });

    useEffect(() => {
        const fetchDoctors = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/doctors', {
                    headers: { Authorization: `Bearer ${user.token}` }
                });
                setDoctors(res.data);
            } catch (error) {
                toast.error('Failed to load doctors');
            } finally {
                setLoading(false);
            }
        };
        fetchDoctors();
    }, [user.token]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        
        if (name === 'doctorId') {
            setFormData({ ...formData, doctorId: value, date: '', timeSlot: '' });
            return;
        }

        if (name === 'date' && formData.doctorId) {
            // Use T12:00:00 to avoid timezone edge case shifting the date to the previous day
            const selectedDate = new Date(value + 'T12:00:00');
            const dayOfWeek = selectedDate.toLocaleDateString('en-US', { weekday: 'long' });
            const selectedDoctor = doctors.find(d => d._id === formData.doctorId);
            
            if (selectedDoctor && selectedDoctor.availableDays && !selectedDoctor.availableDays.includes(dayOfWeek)) {
                const docName = selectedDoctor.user?.name || "The selected doctor";
                toast.error(`${docName} does not work on ${dayOfWeek}s. Please pick an available regular working day.`);
                setFormData(prev => ({ ...prev, date: '', timeSlot: '' }));
                return; // Stop here, do not update the state with the invalid date
            }
        }

        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            await axios.post('http://localhost:5000/api/appointments', formData, {
                headers: { Authorization: `Bearer ${user.token}` }
            });
            toast.success('Appointment booked successfully!');
            navigate('/patient');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to book appointment');
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) return <div className="p-6">Loading doctors...</div>;

    // Get available time slots for selected doctor from the backend API directly!
    const selectedDoctor = doctors.find(d => d._id === formData.doctorId);
    const availableSlots = selectedDoctor?.availableTimeSlots || [];

    return (
        <div className="max-w-3xl mx-auto space-y-6">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Book New Appointment</h1>
            
            <div className="card shadow-sm border border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-800 p-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Select Doctor</label>
                        <select
                            name="doctorId"
                            value={formData.doctorId}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:outline-none transition-colors"
                        >
                            <option value="">-- Choose a Doctor --</option>
                            {doctors.map(doctor => (
                                <option key={doctor._id} value={doctor._id}>
                                    Dr. {doctor.user?.name} - {doctor.specialization || "General"}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Preferred Date</label>
                            <input
                                type="date"
                                name="date"
                                value={formData.date}
                                onChange={handleChange}
                                required
                                min={new Date().toISOString().split('T')[0]}
                                className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:outline-none transition-colors"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Time Slot</label>
                            <select
                                name="timeSlot"
                                value={formData.timeSlot}
                                onChange={handleChange}
                                required
                                disabled={!formData.doctorId}
                                className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:outline-none disabled:opacity-50 transition-colors"
                            >
                                <option value="">-- Choose a Slot --</option>
                                {availableSlots.map(slot => (
                                    <option key={slot} value={slot}>{slot}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Reason for Visit</label>
                        <textarea
                            name="reasonForVisit"
                            value={formData.reasonForVisit}
                            onChange={handleChange}
                            required
                            rows="4"
                            className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:outline-none transition-colors"
                            placeholder="Please briefly describe your symptoms or reason for visit..."
                        ></textarea>
                    </div>

                    <div className="flex justify-end space-x-4 pt-4 border-t border-slate-200 dark:border-slate-700">
                        <button
                            type="button"
                            onClick={() => navigate('/patient')}
                            className="px-6 py-3 font-medium rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={submitting}
                            className="px-6 py-3 font-bold rounded-lg text-white bg-primary-600 hover:bg-primary-700 disabled:opacity-50 transition"
                        >
                            {submitting ? 'Booking...' : 'Confirm Booking'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default BookAppointment;
