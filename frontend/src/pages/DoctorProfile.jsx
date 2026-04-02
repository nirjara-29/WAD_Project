import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { toast } from 'react-toastify';
import { UserCircle, Save } from 'lucide-react';

const DoctorProfile = () => {
    const { user } = useAuth();
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    
    const [formData, setFormData] = useState({
        specialization: '',
        experienceYears: 0,
        contactNumber: '',
        consultationFee: 0,
        availableDays: [],
        availableTimeSlots: []
    });

    const ALL_DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const ALL_SLOTS = [
        "08:00 AM", "09:00 AM", "10:00 AM", "11:00 AM", 
        "12:00 PM", "01:00 PM", "02:00 PM", "03:00 PM", 
        "04:00 PM", "05:00 PM", "06:00 PM"
    ];

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/doctors/profile', {
                    headers: { Authorization: `Bearer ${user.token}` }
                });
                if (res.data) {
                    setFormData({
                        specialization: res.data.specialization || '',
                        experienceYears: res.data.experienceYears || 0,
                        contactNumber: res.data.contactNumber || '',
                        consultationFee: res.data.consultationFee || 0,
                        availableDays: res.data.availableDays || [],
                        availableTimeSlots: res.data.availableTimeSlots || []
                    });
                }
            } catch (error) {
                toast.error('Failed to load profile');
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        if (user?.token) {
            fetchProfile();
        }
    }, [user]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const toggleDay = (day) => {
        setFormData(prev => ({
            ...prev,
            availableDays: prev.availableDays.includes(day)
                ? prev.availableDays.filter(d => d !== day)
                : [...prev.availableDays, day]
        }));
    };

    const toggleSlot = (slot) => {
        setFormData(prev => ({
            ...prev,
            availableTimeSlots: prev.availableTimeSlots.includes(slot)
                ? prev.availableTimeSlots.filter(s => s !== slot)
                : [...prev.availableTimeSlots, slot].sort((a, b) => {
                    // Simple sort based on index in ALL_SLOTS
                    return ALL_SLOTS.indexOf(a) - ALL_SLOTS.indexOf(b);
                })
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            await axios.put('http://localhost:5000/api/doctors/profile', formData, {
                headers: { Authorization: `Bearer ${user.token}` }
            });
            toast.success('Profile updated successfully!');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to update profile');
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) return <div className="p-6">Loading profile...</div>;

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex items-center space-x-3 mb-6">
                <UserCircle className="w-8 h-8 text-primary-500" />
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">My Doctor Profile</h1>
            </div>

            <div className="card shadow-sm border border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-800 p-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Specialization</label>
                            <input
                                type="text"
                                name="specialization"
                                value={formData.specialization}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:outline-none transition-colors"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Experience (Years)</label>
                            <input
                                type="number"
                                name="experienceYears"
                                value={formData.experienceYears}
                                onChange={handleChange}
                                required
                                min="0"
                                className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:outline-none transition-colors"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Contact Number</label>
                            <input
                                type="text"
                                name="contactNumber"
                                value={formData.contactNumber}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:outline-none transition-colors"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Consultation Fee ($)</label>
                            <input
                                type="number"
                                name="consultationFee"
                                value={formData.consultationFee}
                                onChange={handleChange}
                                required
                                min="0"
                                className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:outline-none transition-colors"
                            />
                        </div>
                    </div>

                    <div className="pt-4 border-t border-slate-200 dark:border-slate-700">
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">Available Days</label>
                        <div className="flex flex-wrap gap-2">
                            {ALL_DAYS.map(day => (
                                <button
                                    key={day}
                                    type="button"
                                    onClick={() => toggleDay(day)}
                                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                                        formData.availableDays.includes(day)
                                            ? 'bg-primary-600 text-white'
                                            : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
                                    }`}
                                >
                                    {day}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">Available Time Slots</label>
                        <div className="flex flex-wrap gap-2">
                            {ALL_SLOTS.map(slot => (
                                <button
                                    key={slot}
                                    type="button"
                                    onClick={() => toggleSlot(slot)}
                                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                                        formData.availableTimeSlots.includes(slot)
                                            ? 'bg-primary-600 text-white'
                                            : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
                                    }`}
                                >
                                    {slot}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="flex justify-end pt-4 border-t border-slate-200 dark:border-slate-700">
                        <button
                            type="submit"
                            disabled={submitting}
                            className="flex items-center space-x-2 px-6 py-3 font-bold rounded-lg text-white bg-primary-600 hover:bg-primary-700 disabled:opacity-50 transition"
                        >
                            <Save className="w-5 h-5" />
                            <span>{submitting ? 'Saving...' : 'Save Profile'}</span>
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default DoctorProfile;
