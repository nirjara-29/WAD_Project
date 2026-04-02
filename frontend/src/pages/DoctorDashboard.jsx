import { useState, useEffect } from 'react';
import { Calendar, Clock, ClipboardList, Activity, Check, X, UserCog } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

const DoctorDashboard = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [stats, setStats] = useState({ appointmentsToday: 0, pendingApprovals: 0, totalPatients: 0 });
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const [statsRes, apptsRes] = await Promise.all([
                    axios.get('http://localhost:5000/api/doctors/stats', {
                        headers: { Authorization: `Bearer ${user.token}` }
                    }),
                    axios.get('http://localhost:5000/api/appointments', {
                        headers: { Authorization: `Bearer ${user.token}` }
                    })
                ]);
                setStats(statsRes.data);
                setAppointments(apptsRes.data);
            } catch (error) {
                console.error('Failed to fetch dashboard data', error);
                toast.error('Failed to load dashboard data');
            } finally {
                setLoading(false);
            }
        };

        if (user?.token) {
            fetchDashboardData();
        }
    }, [user]);

    const handleStatusUpdate = async (id, status) => {
        try {
            await axios.put(`http://localhost:5000/api/appointments/${id}/status`, { status }, {
                headers: { Authorization: `Bearer ${user.token}` }
            });
            toast.success(`Appointment ${status.toLowerCase()}ed`);
            // Refresh data
            const [statsRes, apptsRes] = await Promise.all([
                axios.get('http://localhost:5000/api/doctors/stats', {
                    headers: { Authorization: `Bearer ${user.token}` }
                }),
                axios.get('http://localhost:5000/api/appointments', {
                    headers: { Authorization: `Bearer ${user.token}` }
                })
            ]);
            setStats(statsRes.data);
            setAppointments(apptsRes.data);
        } catch (error) {
            toast.error('Failed to update status');
        }
    };

    const statCards = [
        { label: 'Appointments Today', value: stats.appointmentsToday, icon: <Calendar className="w-8 h-8 text-blue-500" />, bg: 'bg-blue-100 dark:bg-blue-900/40' },
        { label: 'Pending Approvals', value: stats.pendingApprovals, icon: <Clock className="w-8 h-8 text-orange-500" />, bg: 'bg-orange-100 dark:bg-orange-900/40' },
        { label: 'Total Patients', value: stats.totalPatients, icon: <ClipboardList className="w-8 h-8 text-green-500" />, bg: 'bg-green-100 dark:bg-green-900/40' },
    ];

    if (loading) return <div className="p-6 text-slate-600 dark:text-slate-400">Loading your dashboard...</div>;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center flex-wrap gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Doctor Dashboard</h1>
                    <p className="text-slate-600 dark:text-slate-400 mt-1">Ready for consultations, Dr. {user?.name}</p>
                </div>
                <button 
                    onClick={() => navigate('/doctor/profile')}
                    className="flex items-center space-x-2 px-5 py-2.5 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors shadow-sm cursor-pointer"
                >
                    <UserCog className="w-5 h-5" />
                    <span>Edit Profile</span>
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {statCards.map((stat, i) => (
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

            <div className="card bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm mt-8">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Upcoming Appointments</h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-slate-200 dark:border-slate-700">
                                <th className="pb-3 text-sm font-medium text-slate-500 dark:text-slate-400">Patient</th>
                                <th className="pb-3 text-sm font-medium text-slate-500 dark:text-slate-400">Date/Time</th>
                                <th className="pb-3 text-sm font-medium text-slate-500 dark:text-slate-400">Reason</th>
                                <th className="pb-3 text-sm font-medium text-slate-500 dark:text-slate-400">Status</th>
                                <th className="pb-3 text-sm font-medium text-slate-500 dark:text-slate-400">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                            {appointments.length > 0 ? (
                                appointments.map((appt) => (
                                    <tr key={appt._id} className="hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-colors">
                                        <td className="py-4 font-medium text-slate-900 dark:text-white">{appt.patient?.user?.name || 'Unknown Patient'}</td>
                                        <td className="py-4 text-slate-600 dark:text-slate-400">
                                            {new Date(appt.date).toLocaleDateString()} at {appt.timeSlot}
                                        </td>
                                        <td className="py-4 text-slate-600 dark:text-slate-400">{appt.reasonForVisit}</td>
                                        <td className="py-4">
                                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                                                appt.status === 'Pending' ? 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300' :
                                                appt.status === 'Approved' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300' :
                                                appt.status === 'Completed' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300' :
                                                'bg-slate-100 text-slate-800'
                                            }`}>
                                                {appt.status}
                                            </span>
                                        </td>
                                        <td className="py-4 flex space-x-2">
                                            {appt.status === 'Pending' && (
                                                <>
                                                    <button 
                                                        onClick={() => handleStatusUpdate(appt._id, 'Approved')}
                                                        className="p-1.5 rounded-md bg-green-500 text-white hover:bg-green-600 transition-colors"
                                                        title="Approve"
                                                    >
                                                        <Check size={16} />
                                                    </button>
                                                    <button 
                                                        onClick={() => handleStatusUpdate(appt._id, 'Rejected')}
                                                        className="p-1.5 rounded-md bg-red-500 text-white hover:bg-red-600 transition-colors"
                                                        title="Reject"
                                                    >
                                                        <X size={16} />
                                                    </button>
                                                </>
                                            )}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="5" className="py-12 text-center text-slate-500 dark:text-slate-400 italic">
                                        No appointments found for your profile.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default DoctorDashboard;
