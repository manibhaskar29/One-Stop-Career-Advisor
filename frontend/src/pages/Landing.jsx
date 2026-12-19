import { Link } from 'react-router-dom';
import {
    Rocket,
    Brain,
    GraduationCap,
    CalendarClock,
    TrendingUp,
    ArrowRight,
    LogIn,
    UserPlus,
} from 'lucide-react';

const Landing = () => {
    const features = [
        {
            icon: <Brain className="w-8 h-8 text-white" />,
            title: 'Career Assessment',
            description: 'Take our comprehensive quiz to discover careers that match your interests and skills',
            badgeBg: 'bg-blue-600 shadow-blue-600/30',
        },
        {
            icon: <GraduationCap className="w-8 h-8 text-white" />,
            title: 'College Directory',
            description: 'Explore thousands of colleges and find the perfect fit for your career goals',
            badgeBg: 'bg-purple-600 shadow-purple-600/30',
        },
        {
            icon: <CalendarClock className="w-8 h-8 text-white" />,
            title: 'Career Timeline',
            description: 'Plan your journey with personalized milestones and track your progress',
            badgeBg: 'bg-emerald-500 shadow-emerald-500/30',
        },
        {
            icon: <TrendingUp className="w-8 h-8 text-white" />,
            title: 'Personalized Recommendations',
            description: 'Get AI-powered career suggestions based on your profile and preferences',
            badgeBg: 'bg-amber-500 shadow-amber-500/30',
        },
    ];

    return (
        <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
            {/* Navbar */}
            <header className="bg-blue-600 text-white shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <span className="text-xl sm:text-2xl font-bold tracking-tight">
                        One Stop Career Guide
                    </span>
                    <div className="flex items-center gap-3">
                        <Link
                            to="/login"
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-white hover:bg-blue-700 transition-colors"
                        >
                            <LogIn className="w-4 h-4" />
                            <span>Login</span>
                        </Link>
                        <Link
                            to="/register"
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg font-semibold bg-white text-blue-600 hover:bg-gray-100 transition-colors shadow-sm"
                        >
                            <UserPlus className="w-4 h-4" />
                            <span>Get Started</span>
                        </Link>
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50 py-16 md:py-24">
                <div className="pointer-events-none absolute top-[10%] left-[5%] w-96 h-96 rounded-full bg-blue-500/15 blur-3xl animate-blob" />
                <div className="pointer-events-none absolute top-[20%] right-[5%] w-80 h-80 rounded-full bg-purple-500/15 blur-3xl animate-blob animation-delay-2000" />

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6 animate-fadeIn">
                            <div>
                                <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
                                    Your Career Journey Starts Here
                                </h1>
                                <p className="text-lg sm:text-xl text-gray-600 leading-relaxed">
                                    Discover your perfect career path with personalized assessments, college recommendations, and expert guidance.
                                </p>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4">
                                <Link
                                    to="/register"
                                    className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-lg shadow-lg shadow-blue-600/30 transition-all hover:-translate-y-0.5"
                                >
                                    <span>Get Started Free</span>
                                    <ArrowRight className="w-5 h-5" />
                                </Link>
                            </div>

                            <div className="flex flex-wrap gap-8 pt-4">
                                <div>
                                    <p className="text-3xl font-bold text-blue-600">10K+</p>
                                    <p className="text-sm text-gray-500">Students Guided</p>
                                </div>
                                <div>
                                    <p className="text-3xl font-bold text-purple-600">500+</p>
                                    <p className="text-sm text-gray-500">Colleges Listed</p>
                                </div>
                                <div>
                                    <p className="text-3xl font-bold text-emerald-600">95%</p>
                                    <p className="text-sm text-gray-500">Success Rate</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-center animate-scaleIn">
                            <div className="w-72 h-72 md:w-96 md:h-96 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center shadow-2xl shadow-blue-600/30">
                                <Rocket className="w-36 h-36 md:w-48 md:h-48 text-white" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="text-center mb-14">
                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
                        Everything You Need to Succeed
                    </h2>
                    <p className="text-lg text-gray-600">
                        Powerful tools to help you make informed career decisions
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-2xl p-8 text-center border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
                        >
                            <div
                                className={`w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center shadow-lg ${feature.badgeBg}`}
                            >
                                {feature.icon}
                            </div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                {feature.title}
                            </h3>
                            <p className="text-sm text-gray-600 leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA Section */}
            <section className="bg-gradient-to-r from-blue-600 to-purple-600 py-16 text-center text-white">
                <div className="max-w-3xl mx-auto px-4">
                    <h2 className="text-3xl sm:text-4xl font-bold mb-3">
                        Ready to Start Your Journey?
                    </h2>
                    <p className="text-lg text-white/90 mb-8">
                        Join thousands of students who have found their perfect career path
                    </p>
                    <Link
                        to="/register"
                        className="inline-flex items-center gap-2 px-10 py-4 rounded-xl bg-white text-blue-600 font-bold text-lg hover:bg-gray-100 transition-transform hover:scale-105 shadow-lg"
                    >
                        <span>Get Started Now</span>
                        <Rocket className="w-5 h-5" />
                    </Link>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-8 text-center mt-auto">
                <p className="text-sm text-gray-300">
                    © 2026 One Stop Career Guide. All rights reserved.
                </p>
            </footer>
        </div>
    );
};

export default Landing;
