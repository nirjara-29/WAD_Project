import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { LogOut, User, Activity, Calendar, Moon, Sun, Menu, X, Users } from 'lucide-react';
import { useState } from 'react';

const Layout = () => {
    const { user, logout } = useAuth();
    const { theme, toggleTheme } = useTheme();
    const navigate = useNavigate();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const getNavLinks = () => {
        if (user?.role === 'Admin') {
            return [
                { name: 'Dashboard', path: '/admin', icon: <Activity className="w-5 h-5" /> },
            ];
        } else if (user?.role === 'Doctor') {
            return [
                { name: 'Dashboard', path: '/doctor', icon: <Activity className="w-5 h-5" /> },
            ];
        } else if (user?.role === 'Patient') {
            return [
                { name: 'Dashboard', path: '/patient', icon: <Activity className="w-5 h-5" /> },
            ];
        }
        return [];
    };

    return (
        <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-slate-900 transition-colors duration-200">
            {/* Sidebar Mobile Overlay */}
            {sidebarOpen && (
                <div className="fixed inset-0 z-20 bg-black/50 lg:hidden" onClick={() => setSidebarOpen(false)}></div>
            )}

            {/* Sidebar */}
            <aside className={`fixed inset-y-0 left-0 z-30 w-64 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 transform transition-transform duration-300 lg:static lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="flex items-center justify-between h-16 px-6 bg-primary-600 text-white dark:bg-slate-900 border-b border-primary-700 dark:border-slate-700">
                    <span className="text-xl font-bold tracking-wider uppercase">HMS Portal</span>
                    <button className="lg:hidden text-white hover:text-gray-200" onClick={() => setSidebarOpen(false)}>
                        <X className="w-6 h-6" />
                    </button>
                </div>
                <div className="p-4 flex-1">
                    <nav className="space-y-1">
                        {getNavLinks().map((link) => (
                            <Link key={link.name} to={link.path} onClick={() => setSidebarOpen(false)} className="flex items-center px-4 py-3 text-sm font-medium text-slate-700 dark:text-slate-200 rounded-lg hover:bg-primary-50 hover:text-primary-600 dark:hover:bg-slate-700 dark:hover:text-white transition-colors">
                                {link.icon}
                                <span className="ml-3">{link.name}</span>
                            </Link>
                        ))}
                    </nav>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex flex-col flex-1 overflow-hidden">
                <header className="flex items-center justify-between h-16 px-6 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 transition-colors">
                    <button className="text-slate-500 hover:text-slate-600 dark:text-slate-400 dark:hover:text-slate-300 lg:hidden" onClick={() => setSidebarOpen(true)}>
                        <Menu className="w-6 h-6" />
                    </button>
                    
                    <div className="flex items-center ml-auto space-x-4">
                        <button onClick={toggleTheme} className="p-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 bg-slate-100 dark:bg-slate-700 rounded-full transition-colors">
                            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                        </button>
                        <div className="flex items-center space-x-2 border-l pl-4 border-slate-200 dark:border-slate-700">
                            <span className="text-sm font-medium text-slate-700 dark:text-slate-300 hidden sm:block">{user?.name} ({user?.role})</span>
                            <button onClick={handleLogout} className="flex items-center p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors">
                                <LogOut className="w-5 h-5" />
                                <span className="ml-2 text-sm font-medium sm:hidden">Logout</span>
                            </button>
                        </div>
                    </div>
                </header>
                <main className="flex-1 overflow-y-auto p-6 text-slate-900 dark:text-slate-100 transition-colors">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default Layout;
