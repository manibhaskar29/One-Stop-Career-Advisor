import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { quizAPI } from '../../services/api';
import {
    ArrowLeft,
    ClipboardList,
    CheckCircle2,
    ChevronRight,
    GraduationCap,
    Sparkles,
    Check,
    AlertCircle,
} from 'lucide-react';

const studentTypeQuestions = [
    {
        id: 'student-type',
        type: 'selection',
        question: 'What is your current education level?',
        options: [
            { value: 'after-10th', label: 'After 10th Standard', description: 'Looking for career paths after completing 10th grade' },
            { value: 'after-12th', label: 'After 12th Standard', description: 'Looking for career paths after completing 12th grade' },
        ],
    },
];

const quizQuestions = [
    // Section A: Academic Strength (5 questions - Most Predictive)
    {
        section: 'A',
        sectionTitle: 'Academic Strength',
        questions: [
            'I can solve maths problems faster than most of my classmates.',
            'I enjoy understanding how machines or gadgets work.',
            'I can easily understand biology or health related topics.',
            'I am comfortable with accounting or money calculations.',
            'I like coding, logical puzzles, or step-by-step problem solving.',
        ],
    },
    // Section B: Interests (5 questions)
    {
        section: 'B',
        sectionTitle: 'Interests',
        questions: [
            'I often explore new technologies or innovations.',
            'I enjoy helping people with their problems.',
            'I like creating designs, videos, or creative content.',
            'I feel excited about business ideas or startups.',
            'I am interested in health, fitness, or medical fields.',
        ],
    },
    // Section C: Work Style & Personality (4 questions)
    {
        section: 'C',
        sectionTitle: 'Work Style & Personality',
        questions: [
            'I enjoy solving complex problems for long hours.',
            'I like taking leadership roles.',
            'I prefer stable government jobs over risky private jobs.',
            'I am comfortable speaking or interacting with many people daily.',
        ],
    },
    // Section D: Career Constraints (4 questions - Very Important for India)
    {
        section: 'D',
        sectionTitle: 'Career Constraints',
        questions: [
            'I want to start earning money as early as possible.',
            'I am willing to study for 5 to 8 years for higher education.',
            'I prefer low-cost government colleges.',
            'I am open to skill-based or diploma courses.',
        ],
    },
    // Section E: Situational Questions (4 questions - Strongest indicators)
    {
        section: 'E',
        sectionTitle: 'Situational Questions',
        type: 'situational',
        questions: [
            {
                question: 'If given free time, I would choose:',
                options: ['Fixing gadgets', 'Reading books', 'Drawing/Creating', 'Planning business', 'Helping people'],
            },
            {
                question: 'In school projects, I usually:',
                options: ['Lead the team', 'Research content', 'Design visuals', 'Present', 'Calculate/Budget'],
            },
            {
                question: 'I feel more proud when:',
                options: ['Building something', 'Helping someone', 'Earning money', 'Winning exams', 'Creating art'],
            },
            {
                question: 'My dream work environment:',
                options: ['Laboratory', 'Hospital', 'Office', 'Outdoor site', 'Classroom', 'Studio'],
            },
        ],
    },
];

const scaleOptions = [
    { value: 5, label: 'Strongly Agree' },
    { value: 4, label: 'Agree' },
    { value: 3, label: 'Neutral' },
    { value: 2, label: 'Disagree' },
    { value: 1, label: 'Strongly Disagree' },
];

const TakeQuiz = () => {
    const navigate = useNavigate();
    const [studentType, setStudentType] = useState('');
    const [showTypeSelection, setShowTypeSelection] = useState(true);
    const [currentSection, setCurrentSection] = useState(0);
    const [currentQuestionInSection, setCurrentQuestionInSection] = useState(0);
    const [answers, setAnswers] = useState({});
    const [completed, setCompleted] = useState(false);
    const [analyzingQuiz, setAnalyzingQuiz] = useState(false);
    const [analysisError, setAnalysisError] = useState('');

    const handleStudentTypeSelect = (type) => {
        setStudentType(type);
        setShowTypeSelection(false);
    };

    const handleAnswer = (answer) => {
        const key = `${currentSection}-${currentQuestionInSection}`;
        setAnswers({ ...answers, [key]: answer });
    };

    const getCurrentQuestion = () => {
        const section = quizQuestions[currentSection];
        if (section.type === 'situational') {
            return section.questions[currentQuestionInSection];
        }
        return section.questions[currentQuestionInSection];
    };

    const getTotalQuestions = () => {
        return quizQuestions.reduce((total, section) => total + section.questions.length, 0);
    };

    const getCurrentQuestionNumber = () => {
        let count = 0;
        for (let i = 0; i < currentSection; i++) {
            count += quizQuestions[i].questions.length;
        }
        return count + currentQuestionInSection + 1;
    };

    const analyzeQuizWithAI = async () => {
        setAnalyzingQuiz(true);
        setAnalysisError('');

        try {
            console.log('Sending quiz data to AI for analysis...');

            // Call backend AI analysis API
            const response = await quizAPI.analyze({
                answers,
                studentType
            });

            if (response.data.success) {
                console.log('AI analysis complete!');

                // Save everything to localStorage
                localStorage.setItem('quizAnswers', JSON.stringify(answers));
                localStorage.setItem('studentType', studentType);
                localStorage.setItem('aiRecommendations', JSON.stringify(response.data.data));

                setAnalyzingQuiz(false);
                setCompleted(true);
            } else {
                throw new Error(response.data.error || 'Analysis failed');
            }
        } catch (error) {
            console.error('AI analysis error:', error);
            setAnalysisError(error.response?.data?.message || error.message || 'Failed to analyze quiz. Please try again.');

            // Save basic data and continue anyway
            localStorage.setItem('quizAnswers', JSON.stringify(answers));
            localStorage.setItem('studentType', studentType);

            // Show error for 3 seconds then proceed
            setTimeout(() => {
                setAnalyzingQuiz(false);
                setCompleted(true);
            }, 3000);
        }
    };

    const handleNext = async () => {
        const currentSectionData = quizQuestions[currentSection];

        if (currentQuestionInSection < currentSectionData.questions.length - 1) {
            setCurrentQuestionInSection(currentQuestionInSection + 1);
        } else if (currentSection < quizQuestions.length - 1) {
            setCurrentSection(currentSection + 1);
            setCurrentQuestionInSection(0);
        } else {
            // Quiz completed - analyze with AI
            await analyzeQuizWithAI();
        }
    };

    const handleBack = () => {
        if (currentQuestionInSection > 0) {
            setCurrentQuestionInSection(currentQuestionInSection - 1);
        } else if (currentSection > 0) {
            setCurrentSection(currentSection - 1);
            setCurrentQuestionInSection(quizQuestions[currentSection - 1].questions.length - 1);
        }
    };

    const progress = (getCurrentQuestionNumber() / getTotalQuestions()) * 100;
    const currentKey = `${currentSection}-${currentQuestionInSection}`;
    const currentAnswer = answers[currentKey];

    // Student Type Selection Screen
    if (showTypeSelection) {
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
                        <ClipboardList className="w-6 h-6" />
                        <h1 className="text-lg sm:text-xl font-bold">Career Assessment Quiz</h1>
                    </div>
                </header>

                <main className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 sm:p-12 text-center">
                        <GraduationCap className="w-20 h-20 text-blue-600 mx-auto mb-6" />
                        <h2 className="text-3xl font-bold text-gray-900 mb-3">
                            Welcome to Career Assessment
                        </h2>
                        <p className="text-gray-600 mb-10">
                            Select your current education level to get personalized career recommendations
                        </p>

                        <div className="space-y-4">
                            {studentTypeQuestions[0].options.map((option) => (
                                <button
                                    key={option.value}
                                    type="button"
                                    onClick={() => handleStudentTypeSelect(option.value)}
                                    className="w-full text-center p-6 sm:p-8 rounded-2xl border border-gray-200 hover:border-blue-600 hover:bg-blue-50/70 transition-all duration-200 hover:scale-[1.01] cursor-pointer"
                                >
                                    <p className="text-2xl font-semibold text-blue-600 mb-1">
                                        {option.label}
                                    </p>
                                    <p className="text-sm text-gray-600">
                                        {option.description}
                                    </p>
                                </button>
                            ))}
                        </div>
                    </div>
                </main>
            </div>
        );
    }

    // AI Analysis Loading Screen
    if (analyzingQuiz) {
        return (
            <div className="min-h-screen bg-gray-50 text-gray-900">
                <header className="bg-blue-600 text-white shadow-sm">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center gap-3">
                        <Sparkles className="w-6 h-6" />
                        <h1 className="text-lg sm:text-xl font-bold">AI Career Analysis</h1>
                    </div>
                </header>

                <main className="max-w-3xl mx-auto px-4 sm:px-6 py-16 text-center">
                    <div className="w-20 h-20 mx-auto mb-8 rounded-full border-4 border-blue-200 border-t-blue-600 animate-spin" />
                    <h2 className="text-3xl font-bold text-gray-900 mb-3">
                        Analyzing Your Responses...
                    </h2>
                    <p className="text-lg text-gray-600 mb-8">
                        Our AI is generating personalized career recommendations based on your:
                    </p>
                    <div className="max-w-xl mx-auto space-y-3 mb-8">
                        {[
                            'Academic Strengths',
                            'Personal Interests',
                            'Work Style Preferences',
                            'Career Constraints',
                            'Behavioral Patterns',
                        ].map((item) => (
                            <div
                                key={item}
                                className="w-full py-2.5 px-4 rounded-full bg-emerald-500 text-white font-medium text-sm shadow-sm"
                            >
                                ✓ {item}
                            </div>
                        ))}
                    </div>
                    <p className="text-gray-500">This may take a few seconds...</p>

                    {analysisError && (
                        <div className="mt-6 max-w-xl mx-auto flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 text-left">
                            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-red-500" />
                            <span>{analysisError}</span>
                        </div>
                    )}
                </main>
            </div>
        );
    }

    // Completion Screen
    if (completed) {
        return (
            <div className="min-h-screen bg-gray-50 text-gray-900">
                <header className="bg-blue-600 text-white shadow-sm">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center gap-3">
                        <ClipboardList className="w-6 h-6" />
                        <h1 className="text-lg sm:text-xl font-bold">Career Assessment Quiz</h1>
                    </div>
                </header>

                <main className="max-w-3xl mx-auto px-4 sm:px-6 py-16 text-center">
                    <CheckCircle2 className="w-24 h-24 text-emerald-500 mx-auto mb-6" />
                    <h2 className="text-4xl font-bold text-gray-900 mb-4">
                        Assessment Completed!
                    </h2>
                    <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                        Excellent! We&apos;ve analyzed your responses across all 5 sections to generate personalized career recommendations based on your strengths, interests, and preferences.
                    </p>
                    <button
                        type="button"
                        onClick={() => navigate('/student/recommendations')}
                        className="px-10 py-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-lg shadow-lg shadow-blue-600/30 transition cursor-pointer"
                    >
                        View My Career Recommendations
                    </button>
                </main>
            </div>
        );
    }

    // Quiz Screen
    const currentSectionData = quizQuestions[currentSection];
    const isFirstQuestion = currentSection === 0 && currentQuestionInSection === 0;
    const isSituational = currentSectionData.type === 'situational';
    const question = getCurrentQuestion();
    const isLastQuestion =
        currentSection === quizQuestions.length - 1 &&
        currentQuestionInSection === currentSectionData.questions.length - 1;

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
                    <ClipboardList className="w-6 h-6" />
                    <h1 className="text-lg sm:text-xl font-bold">Career Assessment Quiz</h1>
                </div>
            </header>

            <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
                {/* Section Stepper */}
                <div className="flex items-center justify-between mb-8">
                    {quizQuestions.map((section, index) => {
                        const isDone = index < currentSection;
                        const isActive = index === currentSection;
                        return (
                            <div key={section.section} className="flex-1 flex items-center last:flex-none">
                                <div className="flex items-center gap-2">
                                    <div
                                        className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                                            isDone || isActive
                                                ? 'bg-blue-600 text-white'
                                                : 'bg-gray-200 text-gray-600'
                                        }`}
                                    >
                                        {isDone ? <Check className="w-4 h-4" /> : index + 1}
                                    </div>
                                    <span
                                        className={`text-xs sm:text-sm hidden sm:inline ${
                                            isActive ? 'font-semibold text-gray-900' : 'text-gray-500'
                                        }`}
                                    >
                                        Section {section.section}
                                    </span>
                                </div>
                                {index < quizQuestions.length - 1 && (
                                    <div
                                        className={`flex-1 h-0.5 mx-2 ${
                                            index < currentSection ? 'bg-blue-600' : 'bg-gray-200'
                                        }`}
                                    />
                                )}
                            </div>
                        );
                    })}
                </div>

                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                        <span className="inline-flex items-center px-3.5 py-1 rounded-full text-sm font-semibold bg-blue-600 text-white">
                            Section {currentSectionData.section}: {currentSectionData.sectionTitle}
                        </span>
                        <span className="text-sm text-gray-500">
                            Question {getCurrentQuestionNumber()} of {getTotalQuestions()}
                        </span>
                    </div>

                    <div className="w-full h-2 bg-blue-100 rounded-full overflow-hidden mb-8">
                        <div
                            className="h-full bg-blue-600 rounded-full transition-all duration-300"
                            style={{ width: `${progress}%` }}
                        />
                    </div>

                    <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-6">
                        {isSituational ? question.question : question}
                    </h2>

                    {isSituational ? (
                        <div className="space-y-3">
                            {question.options.map((option, index) => {
                                const selected = currentAnswer === option;
                                return (
                                    <button
                                        key={index}
                                        type="button"
                                        onClick={() => handleAnswer(option)}
                                        className={`w-full text-left px-5 py-4 rounded-xl transition-all cursor-pointer ${
                                            selected
                                                ? 'border-2 border-blue-600 bg-blue-50 font-semibold text-gray-900'
                                                : 'border border-gray-300 hover:border-blue-500 hover:bg-blue-50/50 text-gray-800'
                                        }`}
                                    >
                                        {option}
                                    </button>
                                );
                            })}
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {scaleOptions.map((option) => {
                                const selected = currentAnswer === option.value;
                                return (
                                    <button
                                        key={option.value}
                                        type="button"
                                        onClick={() => handleAnswer(option.value)}
                                        className={`w-full text-left px-5 py-4 rounded-xl transition-all cursor-pointer ${
                                            selected
                                                ? 'border-2 border-blue-600 bg-blue-50 font-semibold text-gray-900'
                                                : 'border border-gray-300 hover:border-blue-500 hover:bg-blue-50/50 text-gray-800'
                                        }`}
                                    >
                                        {option.label}
                                    </button>
                                );
                            })}
                        </div>
                    )}

                    <div className="flex items-center justify-between mt-8">
                        <button
                            type="button"
                            disabled={isFirstQuestion}
                            onClick={handleBack}
                            className="px-6 py-2.5 rounded-xl border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 disabled:opacity-40 disabled:pointer-events-none transition cursor-pointer"
                        >
                            Back
                        </button>
                        <button
                            type="button"
                            onClick={handleNext}
                            disabled={!currentAnswer}
                            className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:text-gray-500 text-white font-semibold transition cursor-pointer"
                        >
                            <span>{isLastQuestion ? 'Finish' : 'Next'}</span>
                            <ChevronRight className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default TakeQuiz;
