import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    ArrowLeft,
    Sparkles,
    TrendingUp,
    IndianRupee,
    ChevronDown,
    GraduationCap,
    Briefcase,
    Wrench,
    HeartPulse,
    Palette,
    Landmark,
    FlaskConical,
    Info,
} from 'lucide-react';

// Career database for After 10th
const careersAfter10th = [
    {
        category: 'Skill / Diploma / Polytechnic',
        icon: <Wrench className="w-5 h-5" />,
        careers: [
            { title: 'Electrician', duration: '6 months - 2 years', salary: '₹15K - ₹35K/month', demand: 'High' },
            { title: 'Fitter', duration: '1-2 years', salary: '₹12K - ₹30K/month', demand: 'High' },
            { title: 'Mechanic', duration: '6 months - 2 years', salary: '₹15K - ₹40K/month', demand: 'Very High' },
            { title: 'Welder', duration: '6 months - 1 year', salary: '₹18K - ₹35K/month', demand: 'High' },
            { title: 'Plumber', duration: '6 months - 1 year', salary: '₹15K - ₹32K/month', demand: 'High' },
            { title: 'Technician', duration: '1-3 years', salary: '₹18K - ₹40K/month', demand: 'High' },
            { title: 'CNC Operator', duration: '1-2 years', salary: '₹20K - ₹45K/month', demand: 'Very High' },
            { title: 'Automobile Service Engineer', duration: '2-3 years', salary: '₹18K - ₹50K/month', demand: 'High' },
            { title: 'Electronics Technician', duration: '2-3 years', salary: '₹15K - ₹40K/month', demand: 'High' },
            { title: 'Computer Hardware Technician', duration: '1-2 years', salary: '₹12K - ₹35K/month', demand: 'Medium' },
        ],
    },
    {
        category: 'IT / Digital',
        icon: <Wrench className="w-5 h-5" />,
        careers: [
            { title: 'Data Entry Operator', duration: '3-6 months', salary: '₹10K - ₹25K/month', demand: 'Medium' },
            { title: 'Computer Operator', duration: '6 months - 1 year', salary: '₹12K - ₹28K/month', demand: 'Medium' },
            { title: 'Web Designer', duration: '1-2 years', salary: '₹15K - ₹45K/month', demand: 'High' },
            { title: 'Video Editor', duration: '6 months - 1 year', salary: '₹15K - ₹50K/month', demand: 'High' },
            { title: 'Graphic Designer', duration: '1-2 years', salary: '₹15K - ₹45K/month', demand: 'High' },
            { title: 'Digital Marketer', duration: '6 months - 1 year', salary: '₹12K - ₹40K/month', demand: 'Very High' },
            { title: 'Mobile Repair Technician', duration: '3-6 months', salary: '₹12K - ₹35K/month', demand: 'High' },
        ],
    },
    {
        category: 'Healthcare Support',
        icon: <HeartPulse className="w-5 h-5" />,
        careers: [
            { title: 'Nursing Assistant', duration: '1-2 years', salary: '₹12K - ₹30K/month', demand: 'High' },
            { title: 'Lab Technician', duration: '2 years', salary: '₹15K - ₹35K/month', demand: 'High' },
            { title: 'Pharmacy Assistant', duration: '1-2 years', salary: '₹12K - ₹28K/month', demand: 'Medium' },
            { title: 'Health Worker', duration: '6 months - 1 year', salary: '₹10K - ₹25K/month', demand: 'High' },
            { title: 'Medical Record Assistant', duration: '1 year', salary: '₹12K - ₹26K/month', demand: 'Medium' },
        ],
    },
    {
        category: 'Government / Defense',
        icon: <Landmark className="w-5 h-5" />,
        careers: [
            { title: 'Army Soldier', duration: '4 years commitment', salary: '₹21K - ₹69K/month', demand: 'High' },
            { title: 'Police Constable', duration: 'Varies by state', salary: '₹25K - ₹60K/month', demand: 'Medium' },
            { title: 'Railway Technician', duration: '2-3 years diploma', salary: '₹18K - ₹50K/month', demand: 'Medium' },
            { title: 'Forest Guard', duration: 'Varies', salary: '₹20K - ₹45K/month', demand: 'Low' },
        ],
    },
    {
        category: 'Entrepreneurship',
        icon: <Briefcase className="w-5 h-5" />,
        careers: [
            { title: 'Small Shop Owner', duration: 'Self-paced', salary: 'Depends on business', demand: 'High' },
            { title: 'Repair Services', duration: 'Skill based', salary: '₹20K - ₹60K/month', demand: 'High' },
            { title: 'Freelancing (Design/Content)', duration: 'Skill based', salary: 'Variable', demand: 'Very High' },
            { title: 'Agriculture Based Business', duration: 'Self-paced', salary: 'Variable', demand: 'Medium' },
        ],
    },
];

// Career database for After 12th
const careersAfter12th = [
    {
        category: 'Science (MPC/PCM) - Engineering & Tech',
        icon: <Wrench className="w-5 h-5" />,
        stream: 'Science',
        careers: [
            { title: 'Software Engineer', degree: 'B.Tech CS', duration: '4 years', salary: '₹3.5L - ₹25L/year', demand: 'Very High' },
            { title: 'AI/ML Engineer', degree: 'B.Tech CS/AI', duration: '4 years', salary: '₹5L - ₹35L/year', demand: 'Very High' },
            { title: 'Data Scientist', degree: 'B.Tech/B.Sc + certifications', duration: '4 years', salary: '₹5L - ₹30L/year', demand: 'Very High' },
            { title: 'Mechanical Engineer', degree: 'B.Tech Mechanical', duration: '4 years', salary: '₹3L - ₹15L/year', demand: 'High' },
            { title: 'Civil Engineer', degree: 'B.Tech Civil', duration: '4 years', salary: '₹2.5L - ₹12L/year', demand: 'High' },
            { title: 'Electrical Engineer', degree: 'B.Tech Electrical', duration: '4 years', salary: '₹3L - ₹18L/year', demand: 'High' },
            { title: 'Robotics Engineer', degree: 'B.Tech Robotics', duration: '4 years', salary: '₹4L - ₹20L/year', demand: 'High' },
            { title: 'Aerospace Engineer', degree: 'B.Tech Aerospace', duration: '4 years', salary: '₹4L - ₹22L/year', demand: 'Medium' },
        ],
    },
    {
        category: 'Science (MPC/PCM) - Core Science',
        icon: <FlaskConical className="w-5 h-5" />,
        stream: 'Science',
        careers: [
            { title: 'Physicist', degree: 'B.Sc + M.Sc Physics', duration: '5 years', salary: '₹3L - ₹15L/year', demand: 'Medium' },
            { title: 'Chemist', degree: 'B.Sc + M.Sc Chemistry', duration: '5 years', salary: '₹2.5L - ₹12L/year', demand: 'Medium' },
            { title: 'Research Scientist', degree: 'B.Sc + M.Sc + PhD', duration: '8+ years', salary: '₹4L - ₹20L/year', demand: 'Medium' },
            { title: 'Statistician', degree: 'B.Sc Statistics', duration: '3-4 years', salary: '₹3L - ₹14L/year', demand: 'High' },
            { title: 'ISRO Scientist', degree: 'B.Tech + ISRO exam', duration: '4 years + selection', salary: '₹5L - ₹25L/year', demand: 'Low' },
            { title: 'DRDO Engineer', degree: 'B.Tech + DRDO exam', duration: '4 years + selection', salary: '₹5L - ₹20L/year', demand: 'Low' },
        ],
    },
    {
        category: 'Science (BiPC/PCB) - Medical',
        icon: <HeartPulse className="w-5 h-5" />,
        stream: 'Medical',
        careers: [
            { title: 'MBBS Doctor', degree: 'MBBS', duration: '5.5 years', salary: '₹6L - ₹50L/year', demand: 'Very High' },
            { title: 'Dentist', degree: 'BDS', duration: '5 years', salary: '₹4L - ₹30L/year', demand: 'High' },
            { title: 'Physiotherapist', degree: 'BPT', duration: '4.5 years', salary: '₹2.5L - ₹10L/year', demand: 'High' },
            { title: 'Pharmacist', degree: 'B.Pharm', duration: '4 years', salary: '₹2.5L - ₹8L/year', demand: 'High' },
            { title: 'Nurse', degree: 'B.Sc Nursing', duration: '4 years', salary: '₹2L - ₹8L/year', demand: 'Very High' },
            { title: 'Radiologist', degree: 'MBBS + MD', duration: '8.5 years', salary: '₹8L - ₹60L/year', demand: 'High' },
            { title: 'Lab Technologist', degree: 'B.Sc MLT', duration: '3 years', salary: '₹2L - ₹6L/year', demand: 'High' },
        ],
    },
    {
        category: 'Science (BiPC/PCB) - Allied Sciences',
        icon: <FlaskConical className="w-5 h-5" />,
        stream: 'Medical',
        careers: [
            { title: 'Biotechnology Specialist', degree: 'B.Tech/B.Sc Biotech', duration: '4 years', salary: '₹3L - ₹12L/year', demand: 'Medium' },
            { title: 'Nutritionist', degree: 'B.Sc Nutrition', duration: '3 years', salary: '₹2L - ₹8L/year', demand: 'Medium' },
            { title: 'Agriculture Scientist', degree: 'B.Sc Agriculture', duration: '4 years', salary: '₹2.5L - ₹10L/year', demand: 'High' },
            { title: 'Veterinary Doctor', degree: 'BVSc', duration: '5 years', salary: '₹3L - ₹15L/year', demand: 'Medium' },
        ],
    },
    {
        category: 'Commerce - Business & Finance',
        icon: <Briefcase className="w-5 h-5" />,
        stream: 'Commerce',
        careers: [
            { title: 'Chartered Accountant (CA)', degree: 'CA', duration: '4-5 years', salary: '₹6L - ₹50L/year', demand: 'Very High' },
            { title: 'Company Secretary (CS)', degree: 'CS', duration: '3-4 years', salary: '₹4L - ₹25L/year', demand: 'High' },
            { title: 'Cost Accountant (CMA)', degree: 'CMA', duration: '3-4 years', salary: '₹4L - ₹20L/year', demand: 'High' },
            { title: 'Financial Analyst', degree: 'B.Com + MBA/CFA', duration: '5-6 years', salary: '₹4L - ₹30L/year', demand: 'Very High' },
            { title: 'Investment Banker', degree: 'B.Com + MBA', duration: '5 years', salary: '₹6L - ₹40L/year', demand: 'High' },
            { title: 'Tax Consultant', degree: 'B.Com + CA/CS', duration: '4-5 years', salary: '₹3L - ₹20L/year', demand: 'High' },
            { title: 'Business Analyst', degree: 'BBA/B.Com + MBA', duration: '5 years', salary: '₹4L - ₹25L/year', demand: 'Very High' },
            { title: 'Marketing Manager', degree: 'BBA + MBA', duration: '5 years', salary: '₹4L - ₹30L/year', demand: 'High' },
            { title: 'HR Manager', degree: 'BBA/B.Com + MBA', duration: '5 years', salary: '₹3L - ₹20L/year', demand: 'High' },
        ],
    },
    {
        category: 'Commerce - Government Jobs',
        icon: <Landmark className="w-5 h-5" />,
        stream: 'Commerce',
        careers: [
            { title: 'Banking Officer (IBPS PO)', degree: 'Any degree + exam', duration: '3 years + exam', salary: '₹4L - ₹15L/year', demand: 'Very High' },
            { title: 'SSC Jobs (CGL/CHSL)', degree: '12th/Graduation + exam', duration: 'Varies', salary: '₹2.5L - ₹10L/year', demand: 'Very High' },
            { title: 'Insurance Officer (LIC AAO)', degree: 'Graduation + exam', duration: '3 years + exam', salary: '₹4L - ₹12L/year', demand: 'Medium' },
        ],
    },
    {
        category: 'Arts/Humanities - Public Sector',
        icon: <Landmark className="w-5 h-5" />,
        stream: 'Arts',
        careers: [
            { title: 'UPSC Civil Services (IAS/IPS)', degree: 'Any degree + UPSC', duration: '3 years + exam', salary: '₹7L - ₹25L/year', demand: 'Very High' },
            { title: 'State Services (PCS)', degree: 'Any degree + exam', duration: '3 years + exam', salary: '₹5L - ₹15L/year', demand: 'High' },
            { title: 'Police Services', degree: 'Graduation + exam', duration: '3 years + exam', salary: '₹4L - ₹18L/year', demand: 'High' },
            { title: 'Social Worker', degree: 'BA/BSW', duration: '3 years', salary: '₹2L - ₹8L/year', demand: 'Medium' },
        ],
    },
    {
        category: 'Arts/Humanities - Creative',
        icon: <Palette className="w-5 h-5" />,
        stream: 'Arts',
        careers: [
            { title: 'Journalist', degree: 'BA Journalism', duration: '3 years', salary: '₹2.5L - ₹15L/year', demand: 'Medium' },
            { title: 'Writer/Author', degree: 'BA English/Creative Writing', duration: '3 years', salary: 'Variable', demand: 'Medium' },
            { title: 'Graphic Designer', degree: 'B.Des/BFA', duration: '3-4 years', salary: '₹2.5L - ₹12L/year', demand: 'High' },
            { title: 'Animator', degree: 'B.Sc Animation', duration: '3 years', salary: '₹2.5L - ₹15L/year', demand: 'High' },
            { title: 'Filmmaker', degree: 'Film School/BFA', duration: '3-4 years', salary: 'Variable', demand: 'Medium' },
            { title: 'Photographer', degree: 'Diploma/B.A', duration: '1-3 years', salary: 'Variable', demand: 'Medium' },
        ],
    },
    {
        category: 'Arts/Humanities - Academic & Legal',
        icon: <GraduationCap className="w-5 h-5" />,
        stream: 'Arts',
        careers: [
            { title: 'Teacher', degree: 'BA/B.Sc + B.Ed', duration: '4 years', salary: '₹2.5L - ₹10L/year', demand: 'High' },
            { title: 'Professor', degree: 'MA + PhD', duration: '7-8 years', salary: '₹4L - ₹18L/year', demand: 'Medium' },
            { title: 'Lawyer', degree: 'LLB/BA LLB', duration: '3-5 years', salary: '₹3L - ₹50L/year', demand: 'High' },
            { title: 'Counselor/Psychologist', degree: 'BA Psychology + MA', duration: '5 years', salary: '₹2.5L - ₹12L/year', demand: 'High' },
        ],
    },
    {
        category: 'Vocational / Emerging (Any Stream)',
        icon: <Wrench className="w-5 h-5" />,
        stream: 'Any',
        careers: [
            { title: 'UI/UX Designer', degree: 'B.Des/Certification', duration: '6 months - 4 years', salary: '₹3L - ₹20L/year', demand: 'Very High' },
            { title: 'Full Stack Developer', degree: 'B.Tech/Bootcamp', duration: '6 months - 4 years', salary: '₹4L - ₹25L/year', demand: 'Very High' },
            { title: 'App Developer', degree: 'B.Tech/Certification', duration: '6 months - 4 years', salary: '₹3L - ₹20L/year', demand: 'Very High' },
            { title: 'Digital Marketing Specialist', degree: 'Any + Certification', duration: '3 months - 3 years', salary: '₹2.5L - ₹15L/year', demand: 'Very High' },
            { title: 'Content Creator', degree: 'Any', duration: 'Self-paced', salary: 'Variable', demand: 'Very High' },
            { title: 'Ethical Hacker', degree: 'B.Tech + Certifications', duration: '4 years', salary: '₹4L - ₹30L/year', demand: 'High' },
            { title: 'Cybersecurity Analyst', degree: 'B.Tech + Certifications', duration: '4 years', salary: '₹4L - ₹25L/year', demand: 'Very High' },
            { title: 'Cloud Engineer', degree: 'B.Tech + Certifications', duration: '4 years', salary: '₹4L - ₹28L/year', demand: 'Very High' },
        ],
    },
];

const Recommendations = () => {
    const navigate = useNavigate();
    const [studentType] = useState(() => localStorage.getItem('studentType') || 'after-12th');
    const careersData = studentType === 'after-10th' ? careersAfter10th : careersAfter12th;
    const [openCategories, setOpenCategories] = useState({ 0: true });

    const toggleCategory = (index) => {
        setOpenCategories((prev) => ({
            ...prev,
            [index]: !prev[index],
        }));
    };

    const getDemandBadgeClasses = (demand) => {
        if (demand === 'Very High') return 'bg-emerald-100 text-emerald-800';
        if (demand === 'High') return 'bg-blue-100 text-blue-800';
        return 'bg-gray-100 text-gray-700';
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
                    <Sparkles className="w-6 h-6" />
                    <h1 className="text-lg sm:text-xl font-bold">Career Recommendations</h1>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Header */}
                <div className="mb-8">
                    <h2 className="text-3xl font-bold text-gray-900 mb-1">
                        {studentType === 'after-10th' ? 'Career Paths After 10th' : 'Career Paths After 12th'}
                    </h2>
                    <p className="text-gray-600">
                        Comprehensive career options based on your profile and assessment
                    </p>
                    <span className="inline-block mt-3 px-3.5 py-1 rounded-full text-sm font-medium bg-blue-600 text-white">
                        {studentType === 'after-10th' ? 'After 10th Standard' : 'After 12th Standard'}
                    </span>
                </div>

                <div className="mb-8 flex items-start gap-3 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3.5 text-sm text-blue-900">
                    <Info className="w-5 h-5 shrink-0 mt-0.5 text-blue-600" />
                    <p>
                        These recommendations are based on your quiz responses. Explore each category to find careers that match your interests, strengths, and goals.
                    </p>
                </div>

                {/* Career Categories */}
                <div className="space-y-4">
                    {careersData.map((categoryData, catIndex) => {
                        const isOpen = Boolean(openCategories[catIndex]);
                        return (
                            <div
                                key={catIndex}
                                className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
                            >
                                <button
                                    type="button"
                                    onClick={() => toggleCategory(catIndex)}
                                    className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-50 transition cursor-pointer"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0">
                                            {categoryData.icon}
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-semibold text-gray-900">
                                                {categoryData.category}
                                            </h3>
                                            <p className="text-xs text-gray-500">
                                                {categoryData.careers.length} career options
                                            </p>
                                        </div>
                                    </div>
                                    <ChevronDown
                                        className={`w-5 h-5 text-gray-500 transition-transform duration-200 ${
                                            isOpen ? 'rotate-180' : ''
                                        }`}
                                    />
                                </button>

                                {isOpen && (
                                    <div className="px-6 pb-6 pt-2 border-t border-gray-100">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            {categoryData.careers.map((career, index) => (
                                                <div
                                                    key={index}
                                                    className="rounded-xl border border-gray-200 p-5 hover:-translate-y-1 hover:shadow-md hover:border-blue-500 transition-all duration-200 bg-white"
                                                >
                                                    <h4 className="text-lg font-semibold text-blue-600 mb-3">
                                                        {career.title}
                                                    </h4>

                                                    <div className="space-y-2 text-sm text-gray-600">
                                                        {career.degree && (
                                                            <div className="flex items-center gap-2">
                                                                <GraduationCap className="w-4 h-4 text-gray-400 shrink-0" />
                                                                <span>
                                                                    <strong className="text-gray-800">Degree:</strong> {career.degree}
                                                                </span>
                                                            </div>
                                                        )}

                                                        <div>
                                                            <strong className="text-gray-800">Duration:</strong> {career.duration}
                                                        </div>

                                                        <div className="flex items-center gap-2 text-emerald-600 font-semibold">
                                                            <IndianRupee className="w-4 h-4 shrink-0" />
                                                            <span>{career.salary}</span>
                                                        </div>

                                                        <div className="flex items-center gap-2 pt-1">
                                                            <TrendingUp className="w-4 h-4 text-blue-600 shrink-0" />
                                                            <span
                                                                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getDemandBadgeClasses(career.demand)}`}
                                                            >
                                                                {career.demand} Demand
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>

                {/* Next Steps */}
                <div className="mt-8 rounded-2xl bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-100 p-8 shadow-sm">
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">Next Steps</h3>
                    <div className="space-y-3 text-gray-700">
                        <p>- Explore colleges and institutions that offer courses for your chosen career</p>
                        <p>- Research entrance exams required for your target courses</p>
                        <p>- Connect with professionals in your field of interest</p>
                        <p>- Start building relevant skills through online courses or certifications</p>
                    </div>
                    <button
                        type="button"
                        onClick={() => navigate('/student/colleges')}
                        className="mt-6 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold transition cursor-pointer"
                    >
                        Browse Colleges
                    </button>
                </div>
            </main>
        </div>
    );
};

export default Recommendations;
