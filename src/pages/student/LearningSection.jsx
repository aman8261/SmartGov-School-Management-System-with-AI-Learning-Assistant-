import React from 'react';
import { BookOpen, FlaskConical, Globe, Calculator, Palette, Dumbbell } from 'lucide-react';

const subjects = [
    { name: 'Mathematics', icon: Calculator, progress: 72, chapters: '12/18 Chapters' },
    { name: 'Science', icon: FlaskConical, progress: 58, chapters: '9/16 Chapters' },
    { name: 'English', icon: BookOpen, progress: 85, chapters: '14/17 Chapters' },
    { name: 'Social Studies', icon: Globe, progress: 40, chapters: '6/15 Chapters' },
    { name: 'Art & Craft', icon: Palette, progress: 90, chapters: '9/10 Chapters' },
    { name: 'Physical Education', icon: Dumbbell, progress: 65, chapters: '7/12 Chapters' },
];

const LearningSection = () => (
    <div className="bg-white/70 backdrop-blur-sm rounded-2xl border border-white/60 shadow-sm p-6">
        <h3 className="font-semibold text-slate-800 mb-1">Subject Progress</h3>
        <p className="text-xs text-slate-400 mb-6">Track your learning across all subjects</p>
        <div className="grid md:grid-cols-2 gap-5">
            {subjects.map((s) => {
                const Icon = s.icon;
                return (
                    <div key={s.name} className="p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                                <Icon className="w-5 h-5" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <h4 className="font-medium text-sm text-slate-700">{s.name}</h4>
                                <p className="text-[11px] text-slate-400">{s.chapters}</p>
                            </div>
                            <span className="text-sm font-bold text-slate-700">{s.progress}%</span>
                        </div>
                        <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                            <div
                                className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all"
                                style={{ width: `${s.progress}%` }}
                            />
                        </div>
                    </div>
                );
            })}
        </div>
    </div>
);

export default LearningSection;
