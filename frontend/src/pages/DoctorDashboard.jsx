import { Calendar, Clock, ClipboardList, Activity } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const DoctorDashboard = () => {
    const { user } = useAuth();

    const stats = [
        { label: 'Appointments Today', value: '12', icon: <Calendar className="w-8 h-8 text-blue-500" />, bg: 'bg-blue-100 dark:bg-blue-900/40' },
        { label: 'Pending Approvals', value: '4', icon: <Clock className="w-8 h-8 text-orange-500" />, bg: 'bg-orange-100 dark:bg-orange-900/40' },
        { label: 'Total Patients', value: '348', icon: <ClipboardList className="w-8 h-8 text-green-500" />, bg: 'bg-green-100 dark:bg-green-900/40' },
    ];

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Doctor Dashboard</h1>
                    <p className="text-slate-600 dark:text-slate-400 mt-1">Ready for consultations, Dr. {user?.name}</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {stats.map((stat, i) => (
                    <div key={i} className="card flex items-center p-6 space-x-4 cursor-pointer hover:shadow-md transition-shadow">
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

            <div className="card mt-8 p-6">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Upcoming Appointments</h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-slate-200 dark:border-slate-700">
                                <th className="pb-3 text-sm font-medium text-slate-500 dark:text-slate-400">Patient</th>
                                <th className="pb-3 text-sm font-medium text-slate-500 dark:text-slate-400">Time</th>
                                <th className="pb-3 text-sm font-medium text-slate-500 dark:text-slate-400">Reason</th>
                                <th className="pb-3 text-sm font-medium text-slate-500 dark:text-slate-400">Status</th>
                                <th className="pb-3 text-sm font-medium text-slate-500 dark:text-slate-400">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td colSpan="5" className="py-8 text-center text-slate-500 dark:text-slate-400">
                                    No appointments fetched yet. (Connect Backend)
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default DoctorDashboard;
