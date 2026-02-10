import React, { useState } from 'react';
import { Upload, FileText, CheckCircle, Clock } from 'lucide-react';

const initialHomework = [
    { id: 1, subject: 'Mathematics', title: 'Chapter 5 – Fractions Worksheet', due: '10 Feb 2024', status: 'pending' },
    { id: 2, subject: 'Science', title: 'Photosynthesis Diagram', due: '11 Feb 2024', status: 'pending' },
    { id: 3, subject: 'English', title: 'Essay – My Favorite Season', due: '8 Feb 2024', status: 'submitted', file: 'essay_season.pdf' },
];

const HomeworkSection = () => {
    const [homework, setHomework] = useState(initialHomework);

    const handleUpload = (id) => {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.pdf,.doc,.docx,.jpg,.png';
        input.onchange = (e) => {
            const file = e.target.files?.[0];
            if (file) {
                setHomework((prev) =>
                    prev.map((h) => (h.id === id ? { ...h, status: 'submitted', file: file.name } : h))
                );
            }
        };
        input.click();
    };

    return (
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl border border-white/60 shadow-sm p-6">
            <h3 className="font-semibold text-slate-800 mb-1">Homework Submissions</h3>
            <p className="text-xs text-slate-400 mb-6">Upload your assignments before the deadline</p>
            <div className="space-y-3">
                {homework.map((h) => (
                    <div key={h.id} className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${h.status === 'submitted' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}`}>
                            {h.status === 'submitted' ? <CheckCircle className="w-5 h-5" /> : <Clock className="w-5 h-5" />}
                        </div>
                        <div className="flex-1 min-w-0">
                            <h4 className="font-medium text-sm text-slate-700">{h.title}</h4>
                            <p className="text-[11px] text-slate-400">{h.subject} • Due: {h.due}</p>
                            {h.file && (
                                <p className="text-[11px] text-indigo-600 font-medium mt-1 flex items-center gap-1">
                                    <FileText className="w-3 h-3" /> {h.file}
                                </p>
                            )}
                        </div>
                        {h.status === 'pending' ? (
                            <button
                                onClick={() => handleUpload(h.id)}
                                className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-xs font-medium px-4 py-2 rounded-lg hover:opacity-90 transition-opacity flex items-center gap-1.5"
                            >
                                <Upload className="w-3.5 h-3.5" />
                                Upload
                            </button>
                        ) : (
                            <span className="text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-md text-xs font-semibold">Submitted</span>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default HomeworkSection;
