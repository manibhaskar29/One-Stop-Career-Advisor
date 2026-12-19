import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, School, Search, ArrowUpDown } from 'lucide-react';

const colleges = [
    { id: 1, name: 'MIT', location: 'Cambridge, MA', ranking: 1, tuition: '$53,818', acceptance: '4%', type: 'Private' },
    { id: 2, name: 'Stanford University', location: 'Stanford, CA', ranking: 2, tuition: '$55,473', acceptance: '4%', type: 'Private' },
    { id: 3, name: 'Harvard University', location: 'Cambridge, MA', ranking: 3, tuition: '$51,925', acceptance: '5%', type: 'Private' },
    { id: 4, name: 'UC Berkeley', location: 'Berkeley, CA', ranking: 4, tuition: '$43,176', acceptance: '15%', type: 'Public' },
    { id: 5, name: 'Caltech', location: 'Pasadena, CA', ranking: 5, tuition: '$56,394', acceptance: '3%', type: 'Private' },
    { id: 6, name: 'Carnegie Mellon', location: 'Pittsburgh, PA', ranking: 6, tuition: '$58,924', acceptance: '15%', type: 'Private' },
    { id: 7, name: 'UCLA', location: 'Los Angeles, CA', ranking: 7, tuition: '$42,218', acceptance: '12%', type: 'Public' },
    { id: 8, name: 'University of Michigan', location: 'Ann Arbor, MI', ranking: 8, tuition: '$51,200', acceptance: '23%', type: 'Public' },
    { id: 9, name: 'Georgia Tech', location: 'Atlanta, GA', ranking: 9, tuition: '$33,794', acceptance: '21%', type: 'Public' },
    { id: 10, name: 'UT Austin', location: 'Austin, TX', ranking: 10, tuition: '$38,326', acceptance: '32%', type: 'Public' },
];

const CollegeDirectory = () => {
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');
    const [sortConfig, setSortConfig] = useState({ key: 'ranking', direction: 'asc' });

    const columns = [
        { key: 'ranking', label: 'Rank', align: 'text-center' },
        { key: 'name', label: 'College Name', align: 'text-left' },
        { key: 'location', label: 'Location', align: 'text-left' },
        { key: 'type', label: 'Type', align: 'text-left' },
        { key: 'tuition', label: 'Tuition', align: 'text-left' },
        { key: 'acceptance', label: 'Acceptance Rate', align: 'text-left' },
    ];

    const handleSort = (key) => {
        setSortConfig((prev) => ({
            key,
            direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc',
        }));
    };

    const filteredColleges = useMemo(() => {
        const filtered = colleges.filter(
            (college) =>
                college.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                college.location.toLowerCase().includes(searchQuery.toLowerCase())
        );

        return [...filtered].sort((a, b) => {
            const valA = a[sortConfig.key];
            const valB = b[sortConfig.key];
            const comparison =
                typeof valA === 'number' && typeof valB === 'number'
                    ? valA - valB
                    : String(valA).localeCompare(String(valB), undefined, { numeric: true });
            return sortConfig.direction === 'asc' ? comparison : -comparison;
        });
    }, [searchQuery, sortConfig]);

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
                    <School className="w-6 h-6" />
                    <h1 className="text-lg sm:text-xl font-bold">College Directory</h1>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-1">Explore Colleges</h2>
                <p className="text-gray-600 mb-6">
                    Search and compare top colleges to find your perfect fit
                </p>

                <div className="relative mb-6">
                    <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
                    <input
                        type="text"
                        placeholder="Search by college name or location..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-300 bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                    />
                </div>

                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-gray-50 border-b border-gray-200 text-gray-700">
                                <tr>
                                    {columns.map((col) => (
                                        <th key={col.key} className={`px-6 py-4 font-semibold ${col.align}`}>
                                            <button
                                                type="button"
                                                onClick={() => handleSort(col.key)}
                                                className="inline-flex items-center gap-1.5 hover:text-blue-600 transition cursor-pointer"
                                            >
                                                <span>{col.label}</span>
                                                <ArrowUpDown className="w-3.5 h-3.5 text-gray-400" />
                                            </button>
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {filteredColleges.length === 0 ? (
                                    <tr>
                                        <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                                            No colleges match your search.
                                        </td>
                                    </tr>
                                ) : (
                                    filteredColleges.map((college) => (
                                        <tr
                                            key={college.id}
                                            className="hover:bg-blue-50/60 transition-colors"
                                        >
                                            <td className="px-6 py-4 text-center font-medium text-gray-700">
                                                {college.ranking}
                                            </td>
                                            <td className="px-6 py-4 font-semibold text-gray-900">
                                                {college.name}
                                            </td>
                                            <td className="px-6 py-4 text-gray-600">{college.location}</td>
                                            <td className="px-6 py-4 text-gray-600">{college.type}</td>
                                            <td className="px-6 py-4 text-gray-700">{college.tuition}</td>
                                            <td className="px-6 py-4 text-gray-700">{college.acceptance}</td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                    <div className="px-6 py-3 bg-gray-50 border-t border-gray-100 text-xs text-gray-500">
                        Showing {filteredColleges.length} of {colleges.length} colleges
                    </div>
                </div>
            </main>
        </div>
    );
};

export default CollegeDirectory;
