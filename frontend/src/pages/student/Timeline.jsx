import { useNavigate } from 'react-router-dom';
import {
    ArrowLeft,
    CalendarClock,
    CheckCircle2,
    Circle,
    ClipboardCheck,
    School,
    Briefcase,
    Trophy,
} from 'lucide-react';

const milestones = [
    {
        id: 1,
        title: 'Complete Profile Setup',
        description: 'Fill out your personal information and preferences',
        date: 'Completed',
        status: 'completed',
        icon: <CheckCircle2 className="w-5 h-5" />,
        dotBg: 'bg-emerald-500 text-white',
    },
    {
        id: 2,
        title: 'Take Career Assessment',
        description: 'Complete the comprehensive career quiz',
        date: 'Completed',
        status: 'completed',
        icon: <ClipboardCheck className="w-5 h-5" />,
        dotBg: 'bg-emerald-500 text-white',
    },
    {
        id: 3,
        title: 'Review Recommendations',
        description: 'Explore personalized career suggestions',
        date: 'In Progress',
        status: 'in-progress',
        icon: <Circle className="w-5 h-5" />,
        dotBg: 'bg-blue-600 text-white',
    },
    {
        id: 4,
        title: 'Research Colleges',
        description: 'Browse and shortlist colleges that match your goals',
        date: 'Upcoming',
        status: 'upcoming',
        icon: <School className="w-5 h-5" />,
        dotBg: 'bg-gray-400 text-white',
    },
    {
        id: 5,
        title: 'Apply to Programs',
        description: 'Submit applications to your chosen colleges',
        date: 'Upcoming',
        status: 'upcoming',
        icon: <Briefcase className="w-5 h-5" />,
        dotBg: 'bg-gray-400 text-white',
    },
    {
        id: 6,
        title: 'Start Your Career Journey',
        description: 'Begin your path towards your dream career',
        date: 'Future Goal',
        status: 'upcoming',
        icon: <Trophy className="w-5 h-5" />,
        dotBg: 'bg-gray-400 text-white',
    },
];

const Timeline = () => {
    const navigate = useNavigate();

    const getStatusChip = (status) => {
        const statusConfig = {
            completed: { label: 'Completed', classes: 'bg-emerald-100 text-emerald-800' },
            'in-progress': { label: 'In Progress', classes: 'bg-blue-100 text-blue-800' },
            upcoming: { label: 'Upcoming', classes: 'bg-gray-100 text-gray-700' },
        };

        const config = statusConfig[status];
        return (
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.classes}`}>
                {config.label}
            </span>
        );
    };

    return (
        <div className="min-h-screen bg-gray-50 text-gray-900">
            <header className="bg-blue-600 text-white shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center gap-4">
                    <button
                        type="button"
                        onClick={() => navigate('/student/dashboard')}
                        className="p-2 rounded-full hover:bg-blue-700 transition cursor-pointer"
                        aria-label="Back to dashboard"
                    >
                        <ArrowLeft className="w-5 h-5" />
                    </button>
                    <CalendarClock className="w-6 h-6" />
                    <h1 className="text-lg sm:text-xl font-bold">Career Timeline</h1>
                </div>
            </header>

            <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-1">Your Career Journey</h2>
                <p className="text-gray-600 mb-10">
                    Track your progress and upcoming milestones
                </p>

                <div className="relative space-y-6">
                    {milestones.map((milestone, index) => {
                        const isEven = index % 2 === 0;
                        return (
                            <div
                                key={milestone.id}
                                className="relative grid grid-cols-[40px_1fr] md:grid-cols-[1fr_48px_1fr] items-start gap-4"
                            >
                                {/* Left Date / Card */}
                                <div
                                    className={`hidden md:flex pt-2 ${
                                        isEven ? 'justify-end pr-4 text-right' : 'order-3 justify-start pl-4 text-left'
                                    }`}
                                >
                                    <span className="text-sm font-semibold text-gray-500">
                                        {milestone.date}
                                    </span>
                                </div>

                                {/* Center Dot & Line */}
                                <div className="relative flex flex-col items-center md:order-2 h-full">
                                    <div
                                        className={`w-10 h-10 rounded-full flex items-center justify-center shadow-sm z-10 shrink-0 ${milestone.dotBg}`}
                                    >
                                        {milestone.icon}
                                    </div>
                                    {index < milestones.length - 1 && (
                                        <div className="w-0.5 bg-gray-300 flex-1 min-h-12 mt-2" />
                                    )}
                                </div>

                                {/* Milestone Card */}
                                <div
                                    className={`${
                                        isEven ? 'md:order-3' : 'md:order-1'
                                    }`}
                                >
                                    <div
                                        className={`bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:scale-[1.02] hover:shadow-md transition-all duration-200 ${
                                            milestone.status === 'upcoming' ? 'opacity-70' : ''
                                        }`}
                                    >
                                        <p className="text-xs font-semibold text-gray-500 mb-1 md:hidden">
                                            {milestone.date}
                                        </p>
                                        <div className="flex flex-wrap items-center gap-2 mb-1.5">
                                            <h3 className="text-lg font-semibold text-gray-900">
                                                {milestone.title}
                                            </h3>
                                            {getStatusChip(milestone.status)}
                                        </div>
                                        <p className="text-sm text-gray-600">
                                            {milestone.description}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </main>
        </div>
    );
};

export default Timeline;
