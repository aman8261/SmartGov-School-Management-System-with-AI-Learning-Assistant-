import React, { useState } from 'react';
import {
    User, Calendar, IndianRupee, FileText, MessageSquare,
    ArrowLeft, CheckCircle, AlertCircle, Download, XCircle, Clock
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ChatWithParentModal from '../../components/ChatWithParentModal';
import { downloadIdCard } from '../../utils/downloadIdCard';

const StudentProfile = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('overview');
    const [chatOpen, setChatOpen] = useState(false);

    const student = {
        name: "Rahul Kumar",
        prn: "20241005",
        class: "5-A",
        guardian: "Ramesh Kumar",
        contact: "+91 98765 43210",
        attendance: 92,
        feesStats: { paid: 5000, pending: 2000, total: 7000 },
    };

    const tabs = ['Overview', 'Attendance', 'Fees', 'Documents'];

    const attendanceDays = [
        { day: 1, label: 'Monday', status: 'present' },
        { day: 2, label: 'Tuesday', status: 'present' },
        { day: 3, label: 'Wednesday', status: 'absent' },
        { day: 4, label: 'Thursday', status: 'present' },
        { day: 5, label: 'Friday', status: 'late' },
    ];

    return (
        <div className="min-h-screen bg-background p-4 md:p-8">
            <button
                onClick={() => navigate(-1)}
                className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors text-sm font-medium"
            >
                <ArrowLeft className="w-4 h-4" />
                Back to Dashboard
            </button>

            {/* Header */}
            <div className="bg-card rounded-2xl shadow-sm border border-border p-6 md:p-8 mb-6">
                <div className="flex flex-col md:flex-row items-start gap-6">
                    <div className="w-20 h-20 rounded-2xl bg-accent flex items-center justify-center shrink-0">
                        <span className="text-2xl font-bold text-accent-foreground">
                            {student.name.split(' ').map(n => n[0]).join('')}
                        </span>
                    </div>
                    <div className="flex-1 min-w-0">
                        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                            <div>
                                <h1 className="text-2xl font-bold text-card-foreground">{student.name}</h1>
                                <p className="text-muted-foreground font-medium mt-0.5">
                                    Class {student.class} &bull; PRN: {student.prn}
                                </p>
                            </div>
                            <div className="flex gap-2 shrink-0">
                                <button
                                    onClick={() => downloadIdCard(student)}
                                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-secondary text-secondary-foreground text-sm font-medium hover:bg-secondary/80 transition-colors"
                                >
                                    <Download className="w-4 h-4" />
                                    Download ID Card
                                </button>
                                <button
                                    onClick={() => setChatOpen(true)}
                                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity"
                                >
                                    <MessageSquare className="w-4 h-4" />
                                    Chat with Parent
                                </button>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6 pt-6 border-t border-border">
                            <div>
                                <p className="text-[11px] text-muted-foreground uppercase font-semibold tracking-wider mb-1">Guardian</p>
                                <p className="font-medium text-card-foreground">{student.guardian}</p>
                            </div>
                            <div>
                                <p className="text-[11px] text-muted-foreground uppercase font-semibold tracking-wider mb-1">Contact</p>
                                <p className="font-medium text-card-foreground">{student.contact}</p>
                            </div>
                            <div>
                                <p className="text-[11px] text-muted-foreground uppercase font-semibold tracking-wider mb-1">Status</p>
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-success/10 text-success">
                                    <span className="w-1.5 h-1.5 rounded-full bg-success" />
                                    Active
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-1 mb-6 overflow-x-auto">
                {tabs.map(tab => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab.toLowerCase())}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${activeTab === tab.toLowerCase()
                                ? 'bg-primary text-primary-foreground shadow-sm'
                                : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
                            }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {/* Content */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    {activeTab === 'overview' && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {/* Attendance Card */}
                            <div className="bg-card p-6 rounded-2xl border border-border shadow-sm">
                                <div className="flex items-center gap-2 mb-5">
                                    <div className="p-2 rounded-lg bg-info/10">
                                        <Calendar className="w-4 h-4 text-info" />
                                    </div>
                                    <h3 className="font-semibold text-card-foreground">Attendance</h3>
                                </div>
                                <div className="relative w-24 h-24 mx-auto mb-4">
                                    <svg className="w-24 h-24 -rotate-90" viewBox="0 0 96 96">
                                        <circle cx="48" cy="48" r="40" fill="none" stroke="hsl(var(--border))" strokeWidth="8" />
                                        <circle
                                            cx="48" cy="48" r="40" fill="none"
                                            stroke="hsl(var(--info))" strokeWidth="8"
                                            strokeDasharray={`${student.attendance * 2.51} 251`}
                                            strokeLinecap="round"
                                        />
                                    </svg>
                                    <span className="absolute inset-0 flex items-center justify-center text-lg font-bold text-card-foreground">
                                        {student.attendance}%
                                    </span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Present</span>
                                    <span className="font-semibold text-card-foreground">145 / 160</span>
                                </div>
                            </div>

                            {/* Fee Card */}
                            <div className="bg-card p-6 rounded-2xl border border-border shadow-sm">
                                <div className="flex items-center gap-2 mb-5">
                                    <div className="p-2 rounded-lg bg-success/10">
                                        <IndianRupee className="w-4 h-4 text-success" />
                                    </div>
                                    <h3 className="font-semibold text-card-foreground">Fee Status</h3>
                                </div>
                                <div className="space-y-3">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-muted-foreground">Total Fees</span>
                                        <span className="font-medium text-card-foreground">₹{student.feesStats.total.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-muted-foreground">Paid Amount</span>
                                        <span className="font-medium text-success">₹{student.feesStats.paid.toLocaleString()}</span>
                                    </div>
                                    <div className="w-full bg-secondary h-2 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-success rounded-full transition-all"
                                            style={{ width: `${(student.feesStats.paid / student.feesStats.total) * 100}%` }}
                                        />
                                    </div>
                                    <div className="pt-3 border-t border-border flex justify-between">
                                        <span className="font-semibold text-card-foreground">Pending</span>
                                        <span className="font-bold text-destructive">₹{student.feesStats.pending.toLocaleString()}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'attendance' && (
                        <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
                            <div className="px-5 py-4 border-b border-border bg-secondary/50 flex justify-between items-center">
                                <span className="font-semibold text-card-foreground">February 2024</span>
                                <span className="text-sm text-muted-foreground">20 Working Days</span>
                            </div>
                            <div className="p-4 space-y-2">
                                {attendanceDays.map(item => (
                                    <div key={item.day} className="flex items-center justify-between p-3 rounded-xl hover:bg-secondary/50 transition-colors border border-border">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center font-bold text-accent-foreground text-sm">
                                                {item.day}
                                            </div>
                                            <div>
                                                <p className="font-medium text-card-foreground text-sm">{item.label}, Feb {item.day}</p>
                                                <p className="text-xs text-muted-foreground">9:00 AM – 3:30 PM</p>
                                            </div>
                                        </div>
                                        {item.status === 'present' && (
                                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-success/10 text-success">
                                                <CheckCircle className="w-3 h-3" /> Present
                                            </span>
                                        )}
                                        {item.status === 'absent' && (
                                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-destructive/10 text-destructive">
                                                <XCircle className="w-3 h-3" /> Absent
                                            </span>
                                        )}
                                        {item.status === 'late' && (
                                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-warning/10 text-warning">
                                                <Clock className="w-3 h-3" /> Late
                                            </span>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === 'fees' && (
                        <div className="bg-card rounded-2xl border border-border shadow-sm p-6">
                            <h3 className="font-semibold text-card-foreground mb-4">Payment History</h3>
                            <div className="space-y-3">
                                {[
                                    { date: 'Jan 15, 2024', amount: 2000, method: 'UPI', status: 'paid' },
                                    { date: 'Dec 10, 2023', amount: 1500, method: 'Cash', status: 'paid' },
                                    { date: 'Nov 05, 2023', amount: 1500, method: 'Bank Transfer', status: 'paid' },
                                ].map((payment, i) => (
                                    <div key={i} className="flex items-center justify-between p-4 rounded-xl border border-border">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 rounded-lg bg-success/10">
                                                <CheckCircle className="w-4 h-4 text-success" />
                                            </div>
                                            <div>
                                                <p className="font-medium text-card-foreground text-sm">₹{payment.amount.toLocaleString()}</p>
                                                <p className="text-xs text-muted-foreground">{payment.method}</p>
                                            </div>
                                        </div>
                                        <span className="text-xs text-muted-foreground">{payment.date}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === 'documents' && (
                        <div className="bg-card rounded-2xl border border-border shadow-sm p-6">
                            <h3 className="font-semibold text-card-foreground mb-4">Student Documents</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {['Birth Certificate', 'Transfer Certificate', 'Previous Marksheet', 'Aadhar Card'].map((doc, idx) => (
                                    <div
                                        key={idx}
                                        className="border border-border rounded-xl p-4 flex items-center gap-3 hover:border-primary/50 hover:bg-accent/50 cursor-pointer transition-all group"
                                    >
                                        <div className="w-10 h-10 rounded-xl bg-accent text-accent-foreground flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                                            <FileText className="w-5 h-5" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="font-medium text-card-foreground text-sm">{doc}</p>
                                            <p className="text-xs text-muted-foreground">Verified on 12 Jan 2024</p>
                                        </div>
                                        <Download className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Sidebar */}
                <div className="lg:col-span-1">
                    <div className="bg-card rounded-2xl border border-border shadow-sm p-5 sticky top-6">
                        <h3 className="font-semibold text-card-foreground mb-4 flex items-center gap-2">
                            <AlertCircle className="w-4 h-4 text-warning" />
                            Recent Activity
                        </h3>
                        <div className="space-y-4">
                            {[
                                { time: 'Today, 10:30 AM', text: 'Marked Absent for first half.', color: 'bg-destructive' },
                                { time: 'Yesterday', text: 'Fee payment of ₹2,000 received.', color: 'bg-info' },
                                { time: '2 days ago', text: 'Report card generated for Term 1.', color: 'bg-success' },
                                { time: '5 days ago', text: 'Parent-teacher meeting scheduled.', color: 'bg-warning' },
                            ].map((item, i) => (
                                <div key={i} className="relative pl-4 border-l-2 border-border pb-4 last:pb-0">
                                    <div className={`absolute -left-[5px] top-1 w-2 h-2 rounded-full ${item.color}`} />
                                    <p className="text-xs text-muted-foreground mb-0.5">{item.time}</p>
                                    <p className="text-sm text-card-foreground">{item.text}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <ChatWithParentModal
                isOpen={chatOpen}
                onClose={() => setChatOpen(false)}
                parentName={student.guardian}
                studentName={student.name}
            />
        </div>
    );
};

export default StudentProfile;
