import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
    LayoutDashboard,
    Users,
    School,
    TrendingUp,
    LogOut,
    ShieldCheck,
} from 'lucide-react';

const AdminDashboard = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        if (!user || user.role !== 'admin') {
            navigate('/login');
        }
    }, [user, navigate]);

    const handleLogout = () => {
        setMenuOpen(false);
        logout();
        navigate('/login');
    };

    const stats = [
        { label: 'Total Students', value: '1,247', change: '+12%', icon: <Users className="w-6 h-6 text-white" />, badgeBg: 'bg-blue-600' },
        { label: 'Active Users', value: '834', change: '+8%', icon: <TrendingUp className="w-6 h-6 text-white" />, badgeBg: 'bg-emerald-500' },
        { label: 'Colleges Listed', value: '523', change: '+15', icon: <School className="w-6 h-6 text-white" />, badgeBg: 'bg-purple-600' },
        { label: 'Quizzes Completed', value: '3,492', change: '+24%', icon: <ShieldCheck className="w-6 h-6 text-white" />, badgeBg: 'bg-amber-500' },
    ];

    const recentUsers = [
        { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Student', status: 'Active', joined: '2026-01-28' },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'Student', status: 'Active', joined: '2026-01-27' },
        { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'Student', status: 'Active', joined: '2026-01-26' },
        { id: 4, name: 'Alice Williams', email: 'alice@example.com', role: 'Student', status: 'Active', joined: '2026-01-25' },
        { id: 5, name: 'Charlie Brown', email: 'charlie@example.com', role: 'Student', status: 'Active', joined: '2026-01-24' },
    ];

    return (
        <div className="min-h-screen bg-gray-50 text-gray-900">
            <header className="bg-blue-600 text-white shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <LayoutDashboard className="w-6 h-6" />
                        <span className="text-lg sm:text-xl font-bold">Admin Dashboard</span>
                    </div>

                    <div className="relative">
                        <button
                            type="button"
                            onClick={() => setMenuOpen((prev) => !prev)}
                            className="w-10 h-10 rounded-full bg-amber-500 text-white flex items-center justify-center hover:ring-2 hover:ring-white/60 transition cursor-pointer"
                            aria-label="Admin menu"
                        >
                            <ShieldCheck className="w-5 h-5" />
                        </button>

                        {menuOpen && (
                            <>
                                <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
                                <div className="absolute right-0 mt-2 w-48 rounded-xl bg-white text-gray-800 shadow-lg border border-gray-100 py-1 z-20">
                                    <div className="px-4 py-2 text-sm text-gray-500 border-b border-gray-100 truncate">
                                        {user?.name || 'Admin'}
                                    </div>
                                    <button
                                        type="button"
                                        onClick={handleLogout}
                                        className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
                                    >
                                        <LogOut className="w-4 h-4" />
                                        <span>Logout</span>
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-1">Welcome, Admin!</h1>
                <p className="text-gray-600 mb-8">
                    Manage users, content, and monitor platform activity
                </p>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-10">
                    {stats.map((stat, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-1 transition-all duration-300"
                        >
                            <div className="flex items-center gap-4">
                                <div className={`w-14 h-14 rounded-full flex items-center justify-center shrink-0 ${stat.badgeBg}`}>
                                    {stat.icon}
                                </div>
                                <div>
                                    <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                                    <p className="text-sm text-gray-500">{stat.label}</p>
                                    <span className="inline-block mt-1 px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
                                        {stat.change}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Recent Users */}
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Recent Users</h2>
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-8">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-gray-50 border-b border-gray-200 text-gray-700">
                                <tr>
                                    <th className="px-6 py-4 font-semibold">Name</th>
                                    <th className="px-6 py-4 font-semibold">Email</th>
                                    <th className="px-6 py-4 font-semibold">Role</th>
                                    <th className="px-6 py-4 font-semibold">Status</th>
                                    <th className="px-6 py-4 font-semibold">Joined</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {recentUsers.map((recentUser) => (
                                    <tr key={recentUser.id} className="hover:bg-blue-50/60 transition-colors">
                                        <td className="px-6 py-4 font-medium text-gray-900">{recentUser.name}</td>
                                        <td className="px-6 py-4 text-gray-600">{recentUser.email}</td>
                                        <td className="px-6 py-4">
                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                                {recentUser.role}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
                                                {recentUser.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-gray-600">{recentUser.joined}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Platform Activity</h3>
                        <div className="space-y-4">
                            <div>
                                <div className="flex justify-between text-sm mb-1.5">
                                    <span className="text-gray-600">Quizzes Taken</span>
                                    <span className="font-semibold text-gray-900">85%</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '85%' }} />
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between text-sm mb-1.5">
                                    <span className="text-gray-600">Profile Completion</span>
                                    <span className="font-semibold text-gray-900">72%</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                                    <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '72%' }} />
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between text-sm mb-1.5">
                                    <span className="text-gray-600">College Searches</span>
                                    <span className="font-semibold text-gray-900">68%</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                                    <div className="bg-purple-600 h-2 rounded-full" style={{ width: '68%' }} />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Career Interests</h3>
                        <div className="space-y-3">
                            {[
                                { name: 'Technology', count: 456 },
                                { name: 'Healthcare', count: 342 },
                                { name: 'Business', count: 298 },
                                { name: 'Engineering', count: 267 },
                            ].map((interest, index) => (
                                <div key={index} className="flex justify-between items-center text-sm">
                                    <span className="text-gray-700">{interest.name}</span>
                                    <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                                        {interest.count}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default AdminDashboard;
