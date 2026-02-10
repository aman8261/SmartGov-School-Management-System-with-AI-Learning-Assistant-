import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

const subjects = [
    { name: 'Mathematics', marks: 82, total: 100, grade: 'A', trend: 'up' },
    { name: 'Science', marks: 74, total: 100, grade: 'B+', trend: 'up' },
    { name: 'English', marks: 88, total: 100, grade: 'A+', trend: 'same' },
    { name: 'Social Studies', marks: 65, total: 100, grade: 'B', trend: 'down' },
    { name: 'Hindi', marks: 78, total: 100, grade: 'A', trend: 'up' },
    { name: 'Art & Craft', marks: 92, total: 100, grade: 'A+', trend: 'same' },
];

const totalMarks = subjects.reduce((a, s) => a + s.marks, 0);
const totalPossible = subjects.reduce((a, s) => a + s.total, 0);
const percentage = Math.round((totalMarks / totalPossible) * 100);

const TrendIcon = ({ trend }) => {
    if (trend === 'up') return <TrendingUp className="w-3.5 h-3.5 text-emerald-500" />;
    if (trend === 'down') return <TrendingDown className="w-3.5 h-3.5 text-red-500" />;
    return <Minus className="w-3.5 h-3.5 text-slate-400" />;
};

const ReportCardSection = () => (
    <div className="space-y-5">
        <div className="grid md:grid-cols-3 gap-5">
            {[
                { label: 'Overall Percentage', value: `${percentage}%`, sub: 'Grade A', subColor: 'text-emerald-600' },
                { label: 'Total Marks', value: `${totalMarks}/${totalPossible}`, sub: 'Term 1 Examination', subColor: 'text-slate-400' },
                { label: 'Class Rank', value: '5th', sub: 'Out of 42 students', subColor: 'text-slate-400' },
            ].map((card) => (
                <div key={card.label} className="bg-white/70 backdrop-blur-sm rounded-2xl border border-white/60 shadow-sm p-5">
                    <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">{card.label}</p>
                    <p className="text-3xl font-bold text-slate-800 mt-2">{card.value}</p>
                    <p className={`text-xs font-medium mt-1.5 ${card.subColor}`}>{card.sub}</p>
                </div>
            ))}
        </div>

        <div className="bg-white/70 backdrop-blur-sm rounded-2xl border border-white/60 shadow-sm overflow-hidden">
            <table className="w-full text-left">
                <thead>
                    <tr className="bg-slate-50">
                        <th className="p-4 font-semibold text-slate-400 text-xs uppercase tracking-wider">Subject</th>
                        <th className="p-4 font-semibold text-slate-400 text-xs uppercase tracking-wider">Marks</th>
                        <th className="p-4 font-semibold text-slate-400 text-xs uppercase tracking-wider">Grade</th>
                        <th className="p-4 font-semibold text-slate-400 text-xs uppercase tracking-wider">Trend</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                    {subjects.map((s) => (
                        <tr key={s.name} className="hover:bg-slate-50/50 transition-colors">
                            <td className="p-4 text-sm font-medium text-slate-700">{s.name}</td>
                            <td className="p-4 text-sm text-slate-500">{s.marks}/{s.total}</td>
                            <td className="p-4"><span className="bg-indigo-50 text-indigo-600 px-2.5 py-1 rounded-md text-xs font-semibold">{s.grade}</span></td>
                            <td className="p-4"><TrendIcon trend={s.trend} /></td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
);

export default ReportCardSection;
