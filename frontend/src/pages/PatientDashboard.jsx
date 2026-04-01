import { useState, useEffect } from 'react';
import { Calendar, FileText, CheckCircle, Activity } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const PatientDashboard = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [appointments, setAppointments] = useState([]);
    const [emrs, setEmrs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                // Fetch Appointments
                const apptsRes = await axios.get('http://localhost:5000/api/appointments', {
                    headers: { Authorization: `Bearer ${user.token}` }
                });
                setAppointments(apptsRes.data);

                // Assuming the backend populate returns patient._id which we can extract if appointments exist
                if (apptsRes.data.length > 0) {
                    const patientId = apptsRes.data[0].patient?._id || apptsRes.data[0].patient;
                    if (patientId) {
                         const emrRes = await axios.get(`http://localhost:5000/api/emr/patient/${patientId}`, {
                            headers: { Authorization: `Bearer ${user.token}` }
                         });
                         setEmrs(emrRes.data);
                    }
                }
            } catch (error) {
                console.error('Failed to fetch dashboard data', error);
            } finally {
                setLoading(false);
            }
        };

        if (user?.token) {
            fetchData();
        }
    }, [user]);

    const upcomingAppointments = appointments.filter(a => new Date(a.date) >= new Date() && a.status !== 'Cancelled');
    const pastAppointments = appointments.filter(a => new Date(a.date) < new Date() || a.status === 'Completed' || a.status === 'Cancelled');

    const stats = [
        { label: 'Upcoming Appointments', value: upcomingAppointments.length, icon: <Calendar className="w-8 h-8 text-blue-500" />, bg: 'bg-blue-100 dark:bg-blue-900/40' },
        { label: 'Past Visits', value: pastAppointments.length, icon: <CheckCircle className="w-8 h-8 text-green-500" />, bg: 'bg-green-100 dark:bg-green-900/40' },
        { label: 'Prescriptions/Reports', value: emrs.length, icon: <FileText className="w-8 h-8 text-purple-500" />, bg: 'bg-purple-100 dark:bg-purple-900/40' },
    ];

    if (loading) return <div className="p-6">Loading dashboard components...</div>;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center flex-wrap gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Patient Dashboard</h1>
                    <p className="text-slate-600 dark:text-slate-400 mt-1">Hello, {user?.name}</p>
                </div>
                <button 
                    onClick={() => navigate('/patient/book')}
                    className="px-5 py-2.5 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors shadow-sm cursor-pointer"
                >
                    Book New Appointment
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {stats.map((stat, i) => (
                    <div key={i} className="card bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm flex items-center space-x-4">
                        <div className={`p-4 rounded-full ${stat.bg}`}>
                            {stat.icon}
                        </div>
                        <div>
                            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{stat.label}</p>
                            <p className="text-2xl font-bold text-slate-900 dark:text-white">{stat.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
                <div className="card bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Upcoming Schedule</h3>
                    {upcomingAppointments.length > 0 ? (
                        <div className="space-y-4">
                            {upcomingAppointments.map(appt => (
                                <div key={appt._id} className="p-4 border border-slate-100 dark:border-slate-700 rounded-lg flex justify-between items-center bg-slate-50 dark:bg-slate-900/50">
                                    <div>
                                        <p className="font-bold text-slate-900 dark:text-white">Dr. {appt.doctor?.user?.name || 'Unknown'}</p>
                                        <p className="text-sm text-slate-500 dark:text-slate-400">{new Date(appt.date).toLocaleDateString()} at {appt.timeSlot}</p>
                                    </div>
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${appt.status === 'Pending' ? 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300' : 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300'}`}>
                                        {appt.status}
                                    </span>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="py-12 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-xl flex flex-col items-center justify-center text-slate-500">
                            <Calendar className="w-10 h-10 mb-2 opacity-50" />
                            <p>No upcoming appointments.</p>
                        </div>
                    )}
                </div>

                <div className="card bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">My Medical Records (EMR)</h3>
                    {emrs.length > 0 ? (
                        <div className="space-y-4">
                            {emrs.map(emr => (
                                <div key={emr._id} className="p-4 border border-slate-100 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-900/50">
                                    <div className="flex justify-between items-start mb-2">
                                        <p className="font-bold text-slate-900 dark:text-white">Diagnosis: {emr.diagnosis}</p>
                                        <p className="text-xs text-slate-500 font-medium">{new Date(emr.createdAt).toLocaleDateString()}</p>
                                    </div>
                                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">Consultant: Dr. {emr.doctor?.user?.name || 'Unknown'}</p>
                                    {emr.prescriptions?.length > 0 && (
                                        <div className="mt-2 text-sm bg-white dark:bg-slate-800 p-2 rounded border border-slate-200 dark:border-slate-700">
                                            <p className="font-semibold text-slate-700 dark:text-slate-300 mb-1">Prescriptions:</p>
                                            <ul className="list-disc list-inside text-slate-600 dark:text-slate-400">
                                                {emr.prescriptions.map((p, idx) => (
                                                    <li key={idx}>{p.medicineName} ({p.dosage} - {p.duration})</li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="py-12 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-xl flex flex-col items-center justify-center text-slate-500">
                            <FileText className="w-10 h-10 mb-2 opacity-50" />
                            <p>No records found yet.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default PatientDashboard;
