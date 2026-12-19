import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
    LayoutDashboard,
    User,
    ClipboardList,
    Sparkles,
    School,
    CalendarClock,
    LogOut,
    TrendingUp,
    FolderKanban,
    CheckCircle2,
} from 'lucide-react';

const StudentDashboard = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        if (!user || user.role !== 'student') {
            navigate('/login');
        }
    }, [user, navigate]);

    const handleLogout = () => {
        setMenuOpen(false);
        logout();
        navigate('/login');
    };

    const stats = [
        { label: 'Profile Completion', value: 75, badgeBg: 'bg-blue-600', icon: <User className="w-6 h-6 text-white" /> },
        { label: 'Quizzes Taken', value: 3, max: 5, badgeBg: 'bg-purple-600', icon: <ClipboardList className="w-6 h-6 text-white" /> },
        { label: 'Recommendations', value: 12, badgeBg: 'bg-emerald-500', icon: <Sparkles className="w-6 h-6 text-white" /> },
    ];

    const quickActions = [
        { title: 'Setup Profile', description: 'Complete your profile setup', route: '/student/profile', icon: <User className="w-6 h-6 text-white" />, badgeBg: 'bg-blue-600', borderColor: 'border-t-blue-600' },
        { title: 'Take Quiz', description: 'Discover your career path', route: '/student/quiz', icon: <ClipboardList className="w-6 h-6 text-white" />, badgeBg: 'bg-purple-600', borderColor: 'border-t-purple-600' },
        { title: 'View Recommendations', description: 'See personalized careers', route: '/student/recommendations', icon: <Sparkles className="w-6 h-6 text-white" />, badgeBg: 'bg-emerald-500', borderColor: 'border-t-emerald-500' },
        { title: 'Browse Colleges', description: 'Explore college options', route: '/student/colleges', icon: <School className="w-6 h-6 text-white" />, badgeBg: 'bg-amber-500', borderColor: 'border-t-amber-500' },
        { title: 'Career Timeline', description: 'Track your milestones', route: '/student/timeline', icon: <CalendarClock className="w-6 h-6 text-white" />, badgeBg: 'bg-red-500', borderColor: 'border-t-red-500' },
    ];

    return (
        <div className="min-h-screen bg-gray-50 text-gray-900">
            {/* Top Bar */}
            <header className="bg-blue-600 text-white shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <LayoutDashboard className="w-6 h-6" />
                        <span className="text-lg sm:text-xl font-bold">Student Dashboard</span>
                    </div>

                    <div className="relative">
                        <button
                            type="button"
                            onClick={() => setMenuOpen((prev) => !prev)}
                            className="w-10 h-10 rounded-full bg-purple-600 text-white font-semibold flex items-center justify-center hover:ring-2 hover:ring-white/60 transition cursor-pointer"
                            aria-label="Account menu"
                        >
                            {user?.name?.[0]?.toUpperCase() || user?.email?.[0]?.toUpperCase() || 'S'}
                        </button>

                        {menuOpen && (
                            <>
                                <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
                                <div className="absolute right-0 mt-2 w-48 rounded-xl bg-white text-gray-800 shadow-lg border border-gray-100 py-1 z-20">
                                    <div className="px-4 py-2 text-sm text-gray-500 border-b border-gray-100 truncate">
                                        {user?.name || user?.email}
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
                {/* Welcome Section */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-1">
                        Welcome back, {user?.name?.split(' ')[0] || 'Student'}!
                    </h1>
                    <p className="text-gray-600">
                        Continue your career journey and explore new opportunities
                    </p>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                    {stats.map((stat, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-1 transition-all duration-300"
                        >
                            <div className="flex items-center gap-4">
                                <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${stat.badgeBg}`}>
                                    {stat.icon}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-3xl font-bold text-gray-900">
                                        {stat.value}{stat.max ? `/${stat.max}` : ''}
                                    </p>
                                    <p className="text-sm text-gray-500">{stat.label}</p>
                                    {stat.label === 'Profile Completion' && (
                                        <div className="w-full h-2 bg-blue-100 rounded-full mt-2 overflow-hidden">
                                            <div
                                                className="h-full bg-blue-600 rounded-full"
                                                style={{ width: `${stat.value}%` }}
                                            />
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Quick Actions */}
                <h2 className="text-2xl font-bold text-gray-900 mb-5">Quick Actions</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-10">
                    {quickActions.map((action, index) => (
                        <Link
                            key={index}
                            to={action.route}
                            className={`block bg-white rounded-2xl p-6 shadow-sm border border-gray-100 border-t-4 ${action.borderColor} hover:shadow-lg hover:-translate-y-1.5 transition-all duration-300`}
                        >
                            <div className={`w-11 h-11 rounded-full flex items-center justify-center mb-4 ${action.badgeBg}`}>
                                {action.icon}
                            </div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-1">
                                {action.title}
                            </h3>
                            <p className="text-sm text-gray-600">
                                {action.description}
                            </p>
                        </Link>
                    ))}
                </div>

                {/* Recent Activity */}
                <h2 className="text-2xl font-bold text-gray-900 mb-5">Recent Activity</h2>
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-4">
                    <div className="flex items-center gap-4">
                        <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0" />
                        <div>
                            <p className="font-semibold text-gray-900">Completed Career Assessment Quiz</p>
                            <p className="text-xs text-gray-500">2 days ago</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <TrendingUp className="w-6 h-6 text-blue-600 shrink-0" />
                        <div>
                            <p className="font-semibold text-gray-900">Received 5 new career recommendations</p>
                            <p className="text-xs text-gray-500">3 days ago</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <FolderKanban className="w-6 h-6 text-purple-600 shrink-0" />
                        <div>
                            <p className="font-semibold text-gray-900">Updated profile interests</p>
                            <p className="text-xs text-gray-500">1 week ago</p>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default StudentDashboard;
