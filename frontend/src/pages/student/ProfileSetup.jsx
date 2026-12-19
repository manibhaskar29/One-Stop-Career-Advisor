import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Save, User, Check } from 'lucide-react';

const steps = ['Basic Info', 'Education', 'Interests & Skills'];

const ProfileSetup = () => {
    const navigate = useNavigate();
    const [activeStep, setActiveStep] = useState(0);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        education: '',
        institution: '',
        year: '',
        interests: [],
        skills: [],
    });

    const handleNext = () => {
        setActiveStep((prev) => prev + 1);
    };

    const handleBack = () => {
        setActiveStep((prev) => prev - 1);
    };

    const handleSave = () => {
        // Save profile data
        alert('Profile saved successfully!');
        navigate('/student/dashboard');
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const renderStepContent = (step) => {
        switch (step) {
            case 0:
                return (
                    <div className="space-y-5">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                Full Name
                            </label>
                            <input
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                Email
                            </label>
                            <input
                                name="email"
                                type="email"
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                Phone Number
                            </label>
                            <input
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                            />
                        </div>
                    </div>
                );
            case 1:
                return (
                    <div className="space-y-5">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                Education Level
                            </label>
                            <select
                                name="education"
                                value={formData.education}
                                onChange={handleChange}
                                className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                            >
                                <option value="">Select education level</option>
                                <option value="high-school">High School</option>
                                <option value="undergraduate">Undergraduate</option>
                                <option value="graduate">Graduate</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                Institution Name
                            </label>
                            <input
                                name="institution"
                                value={formData.institution}
                                onChange={handleChange}
                                className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                Graduation Year
                            </label>
                            <input
                                name="year"
                                type="number"
                                value={formData.year}
                                onChange={handleChange}
                                className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                            />
                        </div>
                    </div>
                );
            case 2:
                return (
                    <div className="space-y-6">
                        <div>
                            <p className="text-base font-semibold text-gray-900 mb-3">
                                Select Your Interests
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {['Technology', 'Healthcare', 'Business', 'Arts', 'Engineering', 'Science'].map((interest) => (
                                    <button
                                        key={interest}
                                        type="button"
                                        onClick={() => {}}
                                        className="px-4 py-1.5 rounded-full text-sm font-medium border border-blue-600 text-blue-600 hover:bg-blue-50 transition cursor-pointer"
                                    >
                                        {interest}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div>
                            <p className="text-base font-semibold text-gray-900 mb-3">
                                Select Your Skills
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {['Programming', 'Communication', 'Leadership', 'Problem Solving', 'Creativity', 'Analysis'].map((skill) => (
                                    <button
                                        key={skill}
                                        type="button"
                                        onClick={() => {}}
                                        className="px-4 py-1.5 rounded-full text-sm font-medium border border-purple-600 text-purple-600 hover:bg-purple-50 transition cursor-pointer"
                                    >
                                        {skill}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                );
            default:
                return null;
        }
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
                    <User className="w-6 h-6" />
                    <h1 className="text-lg sm:text-xl font-bold">Profile Setup</h1>
                </div>
            </header>

            <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">
                    {/* Stepper */}
                    <div className="flex items-center justify-between mb-8">
                        {steps.map((label, index) => {
                            const isCompleted = index < activeStep;
                            const isActive = index === activeStep;
                            return (
                                <div key={label} className="flex-1 flex items-center last:flex-none">
                                    <div className="flex items-center gap-2.5">
                                        <div
                                            className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition ${
                                                isCompleted || isActive
                                                    ? 'bg-blue-600 text-white'
                                                    : 'bg-gray-200 text-gray-600'
                                            }`}
                                        >
                                            {isCompleted ? <Check className="w-4 h-4" /> : index + 1}
                                        </div>
                                        <span
                                            className={`text-sm font-medium hidden sm:inline ${
                                                isActive ? 'text-gray-900 font-semibold' : 'text-gray-500'
                                            }`}
                                        >
                                            {label}
                                        </span>
                                    </div>
                                    {index < steps.length - 1 && (
                                        <div
                                            className={`flex-1 h-0.5 mx-3 ${
                                                index < activeStep ? 'bg-blue-600' : 'bg-gray-200'
                                            }`}
                                        />
                                    )}
                                </div>
                            );
                        })}
                    </div>

                    <div className="mb-8">{renderStepContent(activeStep)}</div>

                    <div className="flex items-center justify-end gap-3">
                        <button
                            type="button"
                            disabled={activeStep === 0}
                            onClick={handleBack}
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-gray-700 hover:bg-gray-100 disabled:opacity-40 disabled:pointer-events-none transition cursor-pointer"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            <span>Back</span>
                        </button>
                        {activeStep === steps.length - 1 ? (
                            <button
                                type="button"
                                onClick={handleSave}
                                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold transition cursor-pointer"
                            >
                                <Save className="w-4 h-4" />
                                <span>Save Profile</span>
                            </button>
                        ) : (
                            <button
                                type="button"
                                onClick={handleNext}
                                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold transition cursor-pointer"
                            >
                                <span>Next</span>
                                <ArrowRight className="w-4 h-4" />
                            </button>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default ProfileSetup;
