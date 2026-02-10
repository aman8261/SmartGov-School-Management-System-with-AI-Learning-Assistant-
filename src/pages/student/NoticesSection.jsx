import React from 'react';
import { AlertCircle, CalendarDays, Megaphone, GraduationCap } from 'lucide-react';

const notices = [
    { id: 1, title: 'Annual Day Celebration', date: '15 Feb 2024', category: 'Event', icon: Megaphone, description: 'Annual Day celebrations will be held in the school auditorium. All parents are invited. Students must report by 9 AM in uniform.', urgent: false },
    { id: 2, title: 'Science Unit Test – Revised Schedule', date: '12 Feb 2024', category: 'Exam', icon: GraduationCap, description: 'The Science unit test has been rescheduled from 10 Feb to 12 Feb due to a public holiday. Syllabus remains the same.', urgent: true },
    { id: 3, title: 'Parent-Teacher Meeting', date: '20 Feb 2024', category: 'Meeting', icon: CalendarDays, description: "PTM for Class 5 will be held on 20 Feb from 10 AM to 1 PM. Please bring your child's diary.", urgent: false },
    { id: 4, title: 'Fee Payment Reminder', date: '5 Feb 2024', category: 'Notice', icon: AlertCircle, description: 'Kindly clear pending fee dues for January 2024 at the earliest to avoid late charges.', urgent: true },
];

const NoticesSection = () => (
    <div className="bg-white/70 backdrop-blur-sm rounded-2xl border border-white/60 shadow-sm p-6">
        <h3 className="font-semibold text-slate-800 mb-1">School Notices</h3>
        <p className="text-xs text-slate-400 mb-6">Latest updates and announcements</p>
        <div className="space-y-3">
            {notices.map((n) => {
                const Icon = n.icon;
                return (
                    <div key={n.id} className={`p-4 rounded-xl border transition-colors ${n.urgent ? 'border-red-200 bg-red-50/50' : 'border-slate-100 bg-slate-50'}`}>
                        <div className="flex items-start gap-3">
                            <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${n.urgent ? 'bg-red-100 text-red-600' : 'bg-indigo-50 text-indigo-600'}`}>
                                <Icon className="w-5 h-5" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                    <h4 className="font-medium text-sm text-slate-700">{n.title}</h4>
                                    {n.urgent && <span className="text-red-600 bg-red-100 px-2 py-0.5 rounded text-[10px] font-semibold uppercase">Urgent</span>}
                                </div>
                                <p className="text-xs text-slate-400 mb-2">{n.category} • {n.date}</p>
                                <p className="text-xs text-slate-500 leading-relaxed">{n.description}</p>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    </div>
);

export default NoticesSection;
