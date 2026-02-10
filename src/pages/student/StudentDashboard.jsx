import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import {
    LayoutDashboard, MessageCircle, BookOpen, AlertCircle, FileText,
    IndianRupee, Calendar, CheckCircle, Upload, Play, LogOut, Send
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import AIChatbot from '../AIChatbot';
import AttendanceChart from './AttendanceChart';
import LearningSection from './LearningSection';
import HomeworkSection from './HomeworkSection';
import ReportCardSection from './ReportCardSection';
import NoticesSection from './NoticesSection';
import RequestSection from './RequestSection';

const StudentDashboard = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [viewMode, setViewMode] = useState('student');
    const [activeTab, setActiveTab] = useState('overview');

    const studentData = {
        name: "Aman Gupta",
        class: "5-A",
        attendance: 92,
        pendingHomework: 2,
        nextExam: "Science Unit Test (12 Feb)",
        fees: { pending: 2000, status: "Due" }
    };

    const studentNav = [
        { icon: LayoutDashboard, label: "Overview", tab: 'overview' },
        { icon: BookOpen, label: "My Learning", tab: 'learning' },
        { icon: MessageCircle, label: "AI Doubt Solver", tab: 'ai-chat' },
        { icon: Upload, label: "Homework", tab: 'homework' },
        { icon: Send, label: "Requests", tab: 'requests' },
    ];

    const parentNav = [
        { icon: FileText, label: "Report Cards", tab: 'reports' },
        { icon: IndianRupee, label: "Fee Records", tab: 'fees' },
        { icon: AlertCircle, label: "Notices", tab: 'notices' },
        { icon: Calendar, label: "Attendance", tab: 'attendance' },
    ];

    const currentNav = viewMode === 'student' ? studentNav : parentNav;

    return (
        <div className="min-h-screen bg-[#f0f2f8] flex" style={{ fontFamily: "'Inter', sans-serif" }}>
            {/* Sidebar */}
            <aside className="w-64 bg-[#0f172a] text-white flex flex-col shrink-0">
                <div className="p-6 pb-4">
                    <div className="flex items-center gap-2.5 font-bold text-lg">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                            <LayoutDashboard className="w-4 h-4 text-white" />
                        </div>
                        SmartGov+
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1 ml-[42px]">Student Portal</p>
                </div>

                {/* View Toggle */}
                <div className="px-4 mb-4">
                    <div className="bg-white/10 p-1 rounded-lg flex text-xs font-medium">
                        <button
                            onClick={() => { setViewMode('student'); setActiveTab('overview'); }}
                            className={`flex-1 py-2 rounded-md text-center transition-all ${viewMode === 'student' ? 'bg-indigo-500 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
                        >
                            Student
                        </button>
                        <button
                            onClick={() => { setViewMode('parent'); setActiveTab('reports'); }}
                            className={`flex-1 py-2 rounded-md text-center transition-all ${viewMode === 'parent' ? 'bg-indigo-500 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
                        >
                            Parent
                        </button>
                    </div>
                </div>

                {/* Navigation */}
                <nav className="flex-1 px-3 space-y-1">
                    <p className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold px-3 mb-2">
                        {viewMode === 'student' ? 'Learning' : 'Family'}
                    </p>
                    {currentNav.map(item => (
                        <NavItem
                            key={item.tab}
                            icon={item.icon}
                            label={item.label}
                            active={activeTab === item.tab}
                            onClick={() => setActiveTab(item.tab)}
                        />
                    ))}
                </nav>

                {/* User / Logout */}
                <div className="p-4 border-t border-white/10">
                    <div className="flex items-center gap-3 mb-3 px-2">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-xs font-bold">
                            AG
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium truncate">{studentData.name}</p>
                            <p className="text-[11px] text-slate-500">Class {studentData.class}</p>
                        </div>
                    </div>
                    <button
                        onClick={() => { logout(); navigate('/'); }}
                        className="flex items-center gap-2 text-xs text-slate-500 hover:text-white w-full px-3 py-2 rounded-lg hover:bg-white/5 transition-colors"
                    >
                        <LogOut className="w-3.5 h-3.5" />
                        Sign Out
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto h-screen">
                <div className="max-w-6xl mx-auto p-8">
                    {/* Header */}
                    <header className="flex justify-between items-start mb-8">
                        <motion.div
                            key={viewMode}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            <h1 className="text-2xl font-bold text-slate-800">
                                {viewMode === 'student' ? `Welcome back, ${studentData.name}` : `Parent Dashboard`}
                            </h1>
                            <p className="text-slate-500 text-sm mt-1">Class {studentData.class} • PRN: 20241005</p>
                        </motion.div>
                        {viewMode === 'student' && (
                            <div className="bg-indigo-50 text-indigo-700 px-4 py-2.5 rounded-lg text-xs font-semibold flex items-center gap-2">
                                <Calendar className="w-3.5 h-3.5" />
                                {studentData.nextExam}
                            </div>
                        )}
                    </header>

                    <AnimatePresence mode="wait">
                        {/* Overview */}
                        {activeTab === 'overview' && (
                            <motion.div key="overview" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.3 }}>
                                <div className="grid md:grid-cols-3 gap-5 mb-6">
                                    <StatCard label="Attendance" value={`${studentData.attendance}%`} sub="Good Standing" variant="success" icon={CheckCircle} />
                                    <StatCard label="Pending Homework" value={String(studentData.pendingHomework)} sub="Due Tomorrow" variant="warning" icon={BookOpen} />
                                    <StatCard label="Fee Status" value={`₹${studentData.fees.pending}`} sub={studentData.fees.status} variant="danger" icon={IndianRupee} />
                                </div>
                                <div className="grid md:grid-cols-5 gap-5">
                                    <div className="md:col-span-3">
                                        <AttendanceChart />
                                    </div>
                                    <div className="md:col-span-2 bg-white/70 backdrop-blur-sm rounded-2xl border border-white/60 shadow-sm p-6">
                                        <h3 className="font-semibold text-slate-800 mb-4">Recent Learning</h3>
                                        <div className="space-y-3">
                                            {[
                                                { title: 'Photosynthesis Explained', subject: 'Science • AI Summary' },
                                                { title: 'Fractions & Decimals', subject: 'Mathematics • Chapter 5' },
                                                { title: 'Indian Freedom Struggle', subject: 'History • Timeline' },
                                            ].map((item, i) => (
                                                <div key={i} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer group">
                                                    <div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                                                        <Play className="w-4 h-4" fill="currentColor" />
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <h4 className="font-medium text-sm text-slate-700 truncate">{item.title}</h4>
                                                        <p className="text-[11px] text-slate-400">{item.subject}</p>
                                                    </div>
                                                    <span className="text-[11px] font-medium text-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity">Review →</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {/* AI Chat */}
                        {activeTab === 'ai-chat' && (
                            <motion.div key="ai-chat" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.3 }} className="h-[calc(100vh-12rem)]">
                                <AIChatbot />
                            </motion.div>
                        )}

                        {/* Learning */}
                        {activeTab === 'learning' && (
                            <motion.div key="learning" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.3 }}>
                                <LearningSection />
                            </motion.div>
                        )}

                        {/* Homework */}
                        {activeTab === 'homework' && (
                            <motion.div key="homework" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.3 }}>
                                <HomeworkSection />
                            </motion.div>
                        )}

                        {/* Requests */}
                        {activeTab === 'requests' && (
                            <motion.div key="requests" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.3 }}>
                                <RequestSection />
                            </motion.div>
                        )}

                        {/* Fees */}
                        {activeTab === 'fees' && (
                            <motion.div key="fees" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.3 }}>
                                <div className="bg-white/70 backdrop-blur-sm rounded-2xl border border-white/60 shadow-sm overflow-hidden">
                                    <table className="w-full text-left">
                                        <thead>
                                            <tr className="bg-slate-50">
                                                <th className="p-4 font-semibold text-slate-400 text-xs uppercase tracking-wider">Period</th>
                                                <th className="p-4 font-semibold text-slate-400 text-xs uppercase tracking-wider">Amount</th>
                                                <th className="p-4 font-semibold text-slate-400 text-xs uppercase tracking-wider">Status</th>
                                                <th className="p-4 font-semibold text-slate-400 text-xs uppercase tracking-wider">Action</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-100">
                                            <tr className="hover:bg-slate-50/50 transition-colors">
                                                <td className="p-4 text-sm font-medium text-slate-700">January 2024</td>
                                                <td className="p-4 text-sm text-slate-500">₹2000</td>
                                                <td className="p-4"><span className="text-red-600 bg-red-50 px-2.5 py-1 rounded-md text-xs font-semibold">Pending</span></td>
                                                <td className="p-4"><button className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-xs font-medium px-4 py-2 rounded-lg hover:opacity-90 transition-opacity">Pay Now</button></td>
                                            </tr>
                                            <tr className="hover:bg-slate-50/50 transition-colors">
                                                <td className="p-4 text-sm font-medium text-slate-700">December 2023</td>
                                                <td className="p-4 text-sm text-slate-500">₹2000</td>
                                                <td className="p-4"><span className="text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-md text-xs font-semibold">Paid</span></td>
                                                <td className="p-4"><span className="text-slate-400 text-xs">Receipt #1024</span></td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </motion.div>
                        )}

                        {/* Report Cards */}
                        {activeTab === 'reports' && (
                            <motion.div key="reports" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.3 }}>
                                <ReportCardSection />
                            </motion.div>
                        )}

                        {/* Notices */}
                        {activeTab === 'notices' && (
                            <motion.div key="notices" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.3 }}>
                                <NoticesSection />
                            </motion.div>
                        )}

                        {/* Attendance (Parent) */}
                        {activeTab === 'attendance' && (
                            <motion.div key="attendance" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.3 }}>
                                <AttendanceChart />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </main>
        </div>
    );
};

const NavItem = ({ icon: Icon, label, active, onClick }) => (
    <button
        onClick={onClick}
        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-sm ${active ? 'bg-white/10 text-white font-medium' : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
    >
        <Icon className="w-[18px] h-[18px]" />
        {label}
        {active && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-indigo-400" />}
    </button>
);

const variantStyles = {
    success: { icon: 'bg-emerald-50 text-emerald-600', sub: 'text-emerald-600' },
    warning: { icon: 'bg-amber-50 text-amber-600', sub: 'text-amber-600' },
    danger: { icon: 'bg-red-50 text-red-600', sub: 'text-red-600' },
    primary: { icon: 'bg-indigo-50 text-indigo-600', sub: 'text-indigo-600' },
};

const StatCard = ({ label, value, sub, variant, icon: Icon }) => (
    <div className="bg-white/70 backdrop-blur-sm rounded-2xl border border-white/60 shadow-sm p-5 relative overflow-hidden group hover:-translate-y-0.5 transition-transform">
        <div className={`absolute top-4 right-4 w-10 h-10 rounded-xl ${variantStyles[variant].icon} flex items-center justify-center`}>
            <Icon className="w-5 h-5" />
        </div>
        <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">{label}</p>
        <p className="text-3xl font-bold text-slate-800 mt-2">{value}</p>
        <p className={`text-xs font-medium mt-1.5 ${variantStyles[variant].sub}`}>{sub}</p>
    </div>
);

export default StudentDashboard;
