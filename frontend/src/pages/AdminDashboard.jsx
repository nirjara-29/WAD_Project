import { Users, UserPlus, Activity, Calendar } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const AdminDashboard = () => {
    const { user } = useAuth();

    const stats = [
        { label: 'Total Patients', value: '1,245', icon: <Users className="w-8 h-8 text-blue-500" />, bg: 'bg-blue-100 dark:bg-blue-900/40' },
        { label: 'Total Doctors', value: '84', icon: <UserPlus className="w-8 h-8 text-green-500" />, bg: 'bg-green-100 dark:bg-green-900/40' },
        { label: 'Appointments Today', value: '150', icon: <Calendar className="w-8 h-8 text-purple-500" />, bg: 'bg-purple-100 dark:bg-purple-900/40' },
        { label: 'Revenue', value: '$12,400', icon: <Activity className="w-8 h-8 text-orange-500" />, bg: 'bg-orange-100 dark:bg-orange-900/40' },
    ];

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Admin Dashboard</h1>
                <p className="text-slate-600 dark:text-slate-400 mt-1">Welcome back, {user?.name}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
                <div className="card h-96 flex flex-col items-center justify-center border-dashed">
                    <Activity className="w-12 h-12 text-slate-300 dark:text-slate-600 mb-4" />
                    <p className="text-slate-500 dark:text-slate-400">Activity Chart Placeholder</p>
                </div>
                <div className="card h-96 flex flex-col items-center justify-center border-dashed">
                    <Users className="w-12 h-12 text-slate-300 dark:text-slate-600 mb-4" />
                    <p className="text-slate-500 dark:text-slate-400">Recent Accounts Placeholder</p>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
