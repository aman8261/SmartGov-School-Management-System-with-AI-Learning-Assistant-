import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    ArrowLeft, ArrowRight, Users, CheckSquare, BarChart2, Sparkles, Book, MessageSquare,
    Plus, Save, Check, UserPlus, Clock, Send, Paperclip, FileText, Calendar,
    TrendingUp, AlertCircle, Loader2
} from 'lucide-react';
import AISummaryGenerator from '../AISummaryGenerator';
import { getStudent } from '../../supabase';

const ClassManager = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('attendance');

    const [students, setStudents] = useState([
        { prn: '2024001', name: 'Aarav Patel', roll: 1 },
        { prn: '2024002', name: 'Aditi Sharma', roll: 2 },
        { prn: '2024003', name: 'Rohan Gupta', roll: 3 },
        { prn: '2024004', name: 'Sanya Singh', roll: 4 },
    ]);

    const [chatPrn, setChatPrn] = useState(null);
    const [prnInput, setPrnInput] = useState('');
    const [prnError, setPrnError] = useState('');

    const [showAddModal, setShowAddModal] = useState(false);
    const [addPrn, setAddPrn] = useState('');
    const [addError, setAddError] = useState('');
    const [addLoading, setAddLoading] = useState(false);

    const [attendance, setAttendance] = useState({});
    const [marks, setMarks] = useState({});
    const [chatMessage, setChatMessage] = useState('');
    const [chatMessages, setChatMessages] = useState([
        { id: 1, sender: 'Mrs. Patel (Aarav)', text: 'Will Aarav have extra classes this week?', time: '9:30 AM', isParent: true, prn: '2024001' },
        { id: 2, sender: 'You', text: 'Yes, there will be a revision session on Friday.', time: '9:45 AM', isParent: false, prn: '2024001' },
        { id: 3, sender: 'Mr. Gupta (Rohan)', text: 'Rohan needs help with Chapter 5. Can you suggest resources?', time: '10:15 AM', isParent: true, prn: '2024003' },
    ]);
    const [homeworks, setHomeworks] = useState([
        { id: 1, title: 'Chapter 5 - Force & Motion', dueDate: '2025-02-10', status: 'active', submissions: 3 },
        { id: 2, title: 'Lab Report - Friction Experiment', dueDate: '2025-02-08', status: 'active', submissions: 1 },
        { id: 3, title: 'Chapter 4 - Worksheet', dueDate: '2025-02-01', status: 'completed', submissions: 5 },
    ]);
    const [newHomework, setNewHomework] = useState({ title: '', dueDate: '' });

    const handlePrnSubmit = () => {
        const student = students.find(s => s.prn === prnInput.trim());
        if (student) {
            setChatPrn(student.prn);
            setPrnError('');
            setPrnInput('');
        } else {
            setPrnError('Invalid PRN. Please try again.');
        }
    };

    const clearChatPrn = () => {
        setChatPrn(null);
        setChatMessage('');
    };

    // Fetch student from Supabase by PRN
    const handleAddStudent = async () => {
        const prn = addPrn.trim();
        if (!prn) {
            setAddError('Please enter a PRN.');
            return;
        }

        if (students.find(s => s.prn === prn)) {
            setAddError('Student is already in this class.');
            return;
        }

        setAddLoading(true);
        setAddError('');

        try {
            // Fetch from Supabase
            const result = await getStudent(prn);

            if (result.success && result.data) {
                // Add student from Supabase data
                const newStudent = {
                    prn: result.data.prn,
                    name: result.data.name,
                    roll: students.length + 1  // Assign next roll number
                };
                setStudents(prev => [...prev, newStudent]);
                setAddPrn('');
                setAddError('');
                setShowAddModal(false);
            } else {
                setAddError('Student not found in school records. Please check the PRN.');
            }
        } catch (err) {
            console.error('Error fetching student:', err);
            setAddError('Error connecting to database. Please try again.');
        } finally {
            setAddLoading(false);
        }
    };

    const toggleAttendance = (prn) => {
        setAttendance(prev => ({ ...prev, [prn]: !prev[prn] }));
    };

    const updateMarks = (prn, field, value) => {
        setMarks(prev => ({
            ...prev,
            [prn]: { ...prev[prn], [field]: value }
        }));
    };

    const sendMessage = () => {
        if (!chatMessage.trim() || !chatPrn) return;
        setChatMessages(prev => [...prev, {
            id: Date.now(), sender: 'You', text: chatMessage, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), isParent: false, prn: chatPrn
        }]);
        setChatMessage('');
    };

    const addHomework = () => {
        if (!newHomework.title || !newHomework.dueDate) return;
        setHomeworks(prev => [...prev, { id: Date.now(), ...newHomework, status: 'active', submissions: 0 }]);
        setNewHomework({ title: '', dueDate: '' });
    };

    const tabs = [
        { id: 'attendance', label: 'Attendance', icon: CheckSquare },
        { id: 'marks', label: 'Marks Entry', icon: BarChart2 },
        { id: 'ai-tools', label: 'AI Tools', icon: Sparkles },
        { id: 'homework', label: 'Homework', icon: Book },
        { id: 'chat', label: 'Parent Chat', icon: MessageSquare },
    ];

    const presentCount = students.filter(s => !attendance[s.prn]).length;
    const absentCount = students.filter(s => attendance[s.prn]).length;

    const s = {
        page: { minHeight: '100vh', background: '#f8fafc', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' },
        header: { background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(20px)', borderBottom: '1px solid #e2e8f0', position: 'sticky', top: 0, zIndex: 30 },
        headerInner: { maxWidth: 1152, margin: '0 auto', padding: '0 16px', height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between' },
        backBtn: { width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 12, color: '#64748b', background: 'transparent', border: 'none', cursor: 'pointer', transition: 'all 0.2s' },
        addBtn: { display: 'inline-flex', alignItems: 'center', gap: 8, padding: '8px 16px', fontSize: 13, fontWeight: 600, borderRadius: 12, background: '#3b82f6', color: 'white', border: 'none', cursor: 'pointer', boxShadow: '0 4px 12px rgba(59,130,246,0.25)', transition: 'all 0.2s' },
        tabBar: { maxWidth: 1152, margin: '0 auto', padding: '0 16px', display: 'flex', overflowX: 'auto', gap: 0 },
        tab: (active) => ({ display: 'flex', alignItems: 'center', gap: 8, padding: '12px 20px', fontWeight: 500, fontSize: 14, whiteSpace: 'nowrap', background: 'none', border: 'none', borderBottom: active ? '2px solid #3b82f6' : '2px solid transparent', color: active ? '#3b82f6' : '#64748b', cursor: 'pointer', transition: 'all 0.2s' }),
        main: { maxWidth: 1152, margin: '0 auto', padding: '32px 16px' },
        card: { background: 'white', borderRadius: 16, border: '1px solid #f1f5f9', overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' },
        statCard: (color) => ({ background: 'white', borderRadius: 16, border: '1px solid #f1f5f9', padding: 20, boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }),
        statIcon: (bg, color) => ({ width: 40, height: 40, borderRadius: 12, background: bg, color: color, display: 'flex', alignItems: 'center', justifyContent: 'center' }),
        submitBtn: { display: 'inline-flex', alignItems: 'center', gap: 8, padding: '10px 20px', fontSize: 13, fontWeight: 600, borderRadius: 12, background: '#10b981', color: 'white', border: 'none', cursor: 'pointer', boxShadow: '0 4px 12px rgba(16,185,129,0.25)', transition: 'all 0.2s' },
        th: { padding: '12px 20px', fontSize: 11, fontWeight: 600, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em', borderBottom: '1px solid #f1f5f9', background: '#fafbfc' },
        td: { padding: '16px 20px', borderBottom: '1px solid #f8fafc' },
        presBtn: (absent) => ({ width: '100%', padding: '8px 16px', borderRadius: 10, fontWeight: 700, fontSize: 12, border: absent ? '1px solid #fecaca' : '1px solid #a7f3d0', background: absent ? '#fef2f2' : '#ecfdf5', color: absent ? '#dc2626' : '#059669', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, transition: 'all 0.2s' }),
    };

    return (
        <div style={s.page}>
            <header style={s.header}>
                <div style={s.headerInner}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <button onClick={() => navigate('/teacher')} style={s.backBtn}
                            onMouseEnter={e => { e.currentTarget.style.background = '#f1f5f9'; e.currentTarget.style.color = '#1e293b'; }}
                            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#64748b'; }}>
                            <ArrowLeft size={20} />
                        </button>
                        <div style={{ height: 24, width: 1, background: '#e2e8f0' }} />
                        <div>
                            <h1 style={{ fontSize: 18, fontWeight: 700, color: '#0f172a', margin: 0 }}>Class {id}</h1>
                            <p style={{ fontSize: 12, color: '#64748b', margin: 0, fontWeight: 500 }}>{students.length} Students • Science</p>
                        </div>
                    </div>
                    <button style={s.addBtn}
                        onClick={() => setShowAddModal(true)}
                        onMouseEnter={e => e.currentTarget.style.background = '#2563eb'}
                        onMouseLeave={e => e.currentTarget.style.background = '#3b82f6'}>
                        <UserPlus size={16} /> Add Student
                    </button>
                </div>
                <div style={s.tabBar}>
                    {tabs.map(tab => (
                        <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={s.tab(activeTab === tab.id)}>
                            <tab.icon size={16} /> {tab.label}
                        </button>
                    ))}
                </div>
            </header>

            <main style={s.main}>
                {/* ── ATTENDANCE ── */}
                {activeTab === 'attendance' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
                            {[
                                { label: 'Total', value: students.length, bg: '#eff6ff', color: '#3b82f6', Icon: Users },
                                { label: 'Present', value: presentCount, bg: '#ecfdf5', color: '#10b981', Icon: Check },
                                { label: 'Absent', value: absentCount, bg: '#fef2f2', color: '#ef4444', Icon: Clock },
                            ].map((st, i) => (
                                <div key={i} style={s.statCard()}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                                        <div style={s.statIcon(st.bg, st.color)}><st.Icon size={18} /></div>
                                        <span style={{ fontSize: 13, fontWeight: 500, color: '#64748b' }}>{st.label}</span>
                                    </div>
                                    <p style={{ fontSize: 28, fontWeight: 800, color: st.color, margin: 0 }}>{st.value}</p>
                                </div>
                            ))}
                        </div>
                        <div style={s.card}>
                            <div style={{ padding: '16px 20px', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div>
                                    <h3 style={{ fontSize: 17, fontWeight: 700, color: '#1e293b', margin: 0 }}>Today's Attendance</h3>
                                    <p style={{ fontSize: 13, color: '#94a3b8', margin: '4px 0 0' }}>Mark students present or absent</p>
                                </div>
                                <button style={s.submitBtn}><Save size={16} /> Submit Sheet</button>
                            </div>
                            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                <thead>
                                    <tr>
                                        <th style={{ ...s.th, width: 80 }}>Roll</th>
                                        <th style={s.th}>Student Name</th>
                                        <th style={{ ...s.th, width: 140, textAlign: 'center' }}>Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {students.map(student => (
                                        <tr key={student.prn} onMouseEnter={e => e.currentTarget.style.background = '#fafbfc'} onMouseLeave={e => e.currentTarget.style.background = 'white'}>
                                            <td style={s.td}>
                                                <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 32, height: 32, borderRadius: 10, background: '#f1f5f9', fontWeight: 700, fontSize: 13, color: '#334155' }}>{student.roll}</span>
                                            </td>
                                            <td style={s.td}>
                                                <p style={{ fontWeight: 600, color: '#1e293b', margin: 0 }}>{student.name}</p>
                                                <p style={{ fontSize: 12, color: '#94a3b8', margin: '2px 0 0' }}>PRN: {student.prn}</p>
                                            </td>
                                            <td style={{ ...s.td, textAlign: 'center' }}>
                                                <button onClick={() => toggleAttendance(student.prn)} style={s.presBtn(attendance[student.prn])}>
                                                    {attendance[student.prn] ? 'Absent' : 'Present'}
                                                    {!attendance[student.prn] && <Check size={14} />}
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* ── MARKS ENTRY ── */}
                {activeTab === 'marks' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                        <div style={{ ...s.card }}>
                            <div style={{ padding: '16px 20px', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div>
                                    <h3 style={{ fontSize: 17, fontWeight: 700, color: '#1e293b', margin: 0 }}>Marks Entry</h3>
                                    <p style={{ fontSize: 13, color: '#94a3b8', margin: '4px 0 0' }}>Enter marks for Unit Test 1 (Out of 50)</p>
                                </div>
                                <button style={s.submitBtn}><Save size={16} /> Save Marks</button>
                            </div>
                            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                <thead>
                                    <tr>
                                        <th style={{ ...s.th, width: 80 }}>Roll</th>
                                        <th style={s.th}>Student Name</th>
                                        <th style={{ ...s.th, width: 120, textAlign: 'center' }}>Marks</th>
                                        <th style={{ ...s.th, width: 100, textAlign: 'center' }}>Grade</th>
                                        <th style={{ ...s.th, width: 100, textAlign: 'center' }}>Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {students.map(student => {
                                        const m = parseInt(marks[student.prn]?.marks) || 0;
                                        const grade = m >= 45 ? 'A+' : m >= 40 ? 'A' : m >= 30 ? 'B' : m >= 20 ? 'C' : m > 0 ? 'D' : '-';
                                        const gradeColor = m >= 40 ? '#059669' : m >= 25 ? '#d97706' : m > 0 ? '#dc2626' : '#94a3b8';
                                        return (
                                            <tr key={student.prn} onMouseEnter={e => e.currentTarget.style.background = '#fafbfc'} onMouseLeave={e => e.currentTarget.style.background = 'white'}>
                                                <td style={s.td}>
                                                    <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 32, height: 32, borderRadius: 10, background: '#f1f5f9', fontWeight: 700, fontSize: 13, color: '#334155' }}>{student.roll}</span>
                                                </td>
                                                <td style={s.td}>
                                                    <p style={{ fontWeight: 600, color: '#1e293b', margin: 0 }}>{student.name}</p>
                                                    <p style={{ fontSize: 12, color: '#94a3b8', margin: '2px 0 0' }}>PRN: {student.prn}</p>
                                                </td>
                                                <td style={{ ...s.td, textAlign: 'center' }}>
                                                    <input
                                                        type="number" min="0" max="50" placeholder="0"
                                                        value={marks[student.prn]?.marks || ''}
                                                        onChange={e => updateMarks(student.prn, 'marks', e.target.value)}
                                                        style={{ width: 72, padding: '8px 12px', borderRadius: 10, border: '1px solid #e2e8f0', fontSize: 14, fontWeight: 600, textAlign: 'center', outline: 'none', transition: 'border 0.2s' }}
                                                        onFocus={e => e.target.style.borderColor = '#3b82f6'}
                                                        onBlur={e => e.target.style.borderColor = '#e2e8f0'}
                                                    />
                                                </td>
                                                <td style={{ ...s.td, textAlign: 'center' }}>
                                                    <span style={{ fontWeight: 800, fontSize: 16, color: gradeColor }}>{grade}</span>
                                                </td>
                                                <td style={{ ...s.td, textAlign: 'center' }}>
                                                    {m > 0 && (
                                                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, padding: '4px 10px', borderRadius: 8, fontSize: 11, fontWeight: 600, background: m >= 25 ? '#ecfdf5' : '#fef2f2', color: m >= 25 ? '#059669' : '#dc2626' }}>
                                                            {m >= 25 ? <TrendingUp size={12} /> : <AlertCircle size={12} />}
                                                            {m >= 25 ? 'Pass' : 'Fail'}
                                                        </span>
                                                    )}
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* ── AI TOOLS (UNCHANGED) ── */}
                {activeTab === 'ai-tools' && (
                    <div>
                        <div style={{ background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 16, padding: 20, marginBottom: 32, display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                            <Sparkles size={20} style={{ color: '#2563eb', marginTop: 2 }} />
                            <div>
                                <h3 style={{ fontWeight: 700, color: '#1e40af', margin: 0 }}>AI Topic Summary Generator</h3>
                                <p style={{ fontSize: 14, color: '#3b82f6', margin: '6px 0 0' }}>
                                    Generate simplified explanations, video recommendations, and practice questions for your students automatically.
                                </p>
                            </div>
                        </div>
                        <AISummaryGenerator />
                    </div>
                )}

                {/* ── HOMEWORK ── */}
                {activeTab === 'homework' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                        {/* Add new */}
                        <div style={{ ...s.card, padding: 20 }}>
                            <h3 style={{ fontSize: 16, fontWeight: 700, color: '#1e293b', margin: '0 0 16px' }}>Assign New Homework</h3>
                            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                                <input
                                    placeholder="Homework title..."
                                    value={newHomework.title}
                                    onChange={e => setNewHomework(p => ({ ...p, title: e.target.value }))}
                                    style={{ flex: '1 1 240px', padding: '10px 14px', borderRadius: 10, border: '1px solid #e2e8f0', fontSize: 14, outline: 'none' }}
                                    onFocus={e => e.target.style.borderColor = '#3b82f6'}
                                    onBlur={e => e.target.style.borderColor = '#e2e8f0'}
                                />
                                <input
                                    type="date"
                                    value={newHomework.dueDate}
                                    onChange={e => setNewHomework(p => ({ ...p, dueDate: e.target.value }))}
                                    style={{ padding: '10px 14px', borderRadius: 10, border: '1px solid #e2e8f0', fontSize: 14, outline: 'none' }}
                                    onFocus={e => e.target.style.borderColor = '#3b82f6'}
                                    onBlur={e => e.target.style.borderColor = '#e2e8f0'}
                                />
                                <button onClick={addHomework} style={s.addBtn}><Plus size={16} /> Assign</button>
                            </div>
                        </div>
                        {/* List */}
                        {homeworks.map(hw => (
                            <div key={hw.id} style={{ ...s.card, padding: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                                    <div style={{ width: 44, height: 44, borderRadius: 12, background: hw.status === 'completed' ? '#ecfdf5' : '#eff6ff', color: hw.status === 'completed' ? '#10b981' : '#3b82f6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <FileText size={20} />
                                    </div>
                                    <div>
                                        <p style={{ fontWeight: 600, color: '#1e293b', margin: 0 }}>{hw.title}</p>
                                        <p style={{ fontSize: 12, color: '#94a3b8', margin: '4px 0 0', display: 'flex', alignItems: 'center', gap: 4 }}>
                                            <Calendar size={12} /> Due: {hw.dueDate}
                                        </p>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                    <span style={{ fontSize: 13, fontWeight: 600, color: '#64748b' }}>{hw.submissions}/{students.length} submitted</span>
                                    <span style={{ padding: '4px 12px', borderRadius: 8, fontSize: 12, fontWeight: 600, background: hw.status === 'completed' ? '#ecfdf5' : '#fffbeb', color: hw.status === 'completed' ? '#059669' : '#d97706' }}>
                                        {hw.status === 'completed' ? 'Completed' : 'Active'}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* ── PARENT CHAT ── */}
                {activeTab === 'chat' && (
                    <div style={{ ...s.card, display: 'flex', flexDirection: 'column', height: 'calc(100vh - 200px)' }}>
                        {!chatPrn ? (
                            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 40 }}>
                                <div style={{ width: 64, height: 64, borderRadius: 20, background: '#eff6ff', color: '#3b82f6', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24 }}>
                                    <MessageSquare size={32} />
                                </div>
                                <h3 style={{ fontSize: 20, fontWeight: 700, color: '#1e293b', margin: '0 0 8px' }}>Parent Communication</h3>
                                <p style={{ fontSize: 14, color: '#64748b', margin: '0 0 32px', textAlign: 'center', maxWidth: 400 }}>
                                    Enter a Student PRN to start chatting with their parent.
                                </p>
                                <div style={{ width: '100%', maxWidth: 320 }}>
                                    <input
                                        placeholder="Enter Student PRN (e.g. 2024001)"
                                        value={prnInput}
                                        onChange={e => { setPrnInput(e.target.value); setPrnError(''); }}
                                        onKeyDown={e => e.key === 'Enter' && handlePrnSubmit()}
                                        style={{ width: '100%', padding: '12px 16px', borderRadius: 12, border: prnError ? '1px solid #ef4444' : '1px solid #e2e8f0', fontSize: 15, outline: 'none', marginBottom: 8, transition: 'all 0.2s' }}
                                        onFocus={e => !prnError && (e.target.style.borderColor = '#3b82f6')}
                                        onBlur={e => !prnError && (e.target.style.borderColor = '#e2e8f0')}
                                    />
                                    {prnError && <p style={{ fontSize: 13, color: '#ef4444', margin: '0 0 8px', display: 'flex', alignItems: 'center', gap: 6 }}><AlertCircle size={14} /> {prnError}</p>}
                                    <button
                                        onClick={handlePrnSubmit}
                                        style={{ ...s.addBtn, width: '100%', justifyContent: 'center', padding: '12px', marginTop: 8 }}
                                    >
                                        Start Chatting <ArrowRight size={16} />
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <>
                                <div style={{ padding: '16px 20px', borderBottom: '1px solid #f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                    <div>
                                        <h3 style={{ fontSize: 17, fontWeight: 700, color: '#1e293b', margin: 0 }}>
                                            Chat with {students.find(s => s.prn === chatPrn)?.name}'s Parent
                                        </h3>
                                        <p style={{ fontSize: 13, color: '#94a3b8', margin: '4px 0 0' }}>PRN: {chatPrn}</p>
                                    </div>
                                    <button
                                        onClick={clearChatPrn}
                                        style={{ padding: '8px 16px', borderRadius: 8, fontSize: 13, fontWeight: 600, color: '#64748b', background: '#f1f5f9', border: 'none', cursor: 'pointer', transition: 'all 0.2s' }}
                                        onMouseEnter={e => { e.currentTarget.style.background = '#e2e8f0'; e.currentTarget.style.color = '#1e293b'; }}
                                        onMouseLeave={e => { e.currentTarget.style.background = '#f1f5f9'; e.currentTarget.style.color = '#64748b'; }}
                                    >
                                        Change Student
                                    </button>
                                </div>
                                <div style={{ flex: 1, overflowY: 'auto', padding: 20, display: 'flex', flexDirection: 'column', gap: 16 }}>
                                    {chatMessages.filter(m => m.prn === chatPrn).length === 0 ? (
                                        <div style={{ textAlign: 'center', color: '#94a3b8', marginTop: 40 }}>
                                            <p>No messages yet.</p>
                                        </div>
                                    ) : (
                                        chatMessages.filter(m => m.prn === chatPrn).map(msg => (
                                            <div key={msg.id} style={{ display: 'flex', justifyContent: msg.isParent ? 'flex-start' : 'flex-end' }}>
                                                <div style={{
                                                    maxWidth: '70%', padding: '12px 16px', borderRadius: 16,
                                                    borderTopLeftRadius: msg.isParent ? 4 : 16,
                                                    borderTopRightRadius: msg.isParent ? 16 : 4,
                                                    background: msg.isParent ? '#f1f5f9' : '#3b82f6',
                                                    color: msg.isParent ? '#1e293b' : 'white',
                                                }}>
                                                    <p style={{ fontSize: 11, fontWeight: 600, margin: '0 0 4px', opacity: 0.7 }}>{msg.sender}</p>
                                                    <p style={{ fontSize: 14, margin: 0, lineHeight: 1.5 }}>{msg.text}</p>
                                                    <p style={{ fontSize: 11, margin: '6px 0 0', opacity: 0.5, textAlign: 'right' }}>{msg.time}</p>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>
                                <div style={{ padding: '12px 20px', borderTop: '1px solid #f1f5f9', display: 'flex', gap: 10, alignItems: 'center' }}>
                                    <button style={{ ...s.backBtn, color: '#94a3b8' }}><Paperclip size={18} /></button>
                                    <input
                                        placeholder="Type a message..."
                                        value={chatMessage}
                                        onChange={e => setChatMessage(e.target.value)}
                                        onKeyDown={e => e.key === 'Enter' && sendMessage()}
                                        style={{ flex: 1, padding: '10px 14px', borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 14, outline: 'none' }}
                                        onFocus={e => e.target.style.borderColor = '#3b82f6'}
                                        onBlur={e => e.target.style.borderColor = '#e2e8f0'}
                                    />
                                    <button onClick={sendMessage} style={{ ...s.addBtn, borderRadius: 12, padding: 10 }}><Send size={18} /></button>
                                </div>
                            </>
                        )}
                    </div>
                )}
            </main>

            {/* ── ADD STUDENT MODAL ── */}
            {showAddModal && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100
                }}>
                    <div style={{ background: 'white', borderRadius: 20, padding: 32, width: '100%', maxWidth: 400, boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' }}>
                        <h2 style={{ fontSize: 20, fontWeight: 700, color: '#1e293b', marginBottom: 8 }}>Add Student</h2>
                        <p style={{ fontSize: 14, color: '#64748b', marginBottom: 24 }}>Enter the student's PRN to add them to this class.</p>

                        <input
                            placeholder="Student PRN (e.g. 2024006)"
                            value={addPrn}
                            onChange={e => { setAddPrn(e.target.value); setAddError(''); }}
                            style={{ width: '100%', padding: '12px 16px', borderRadius: 12, border: addError ? '1px solid #ef4444' : '1px solid #e2e8f0', fontSize: 15, outline: 'none', marginBottom: 8 }}
                            onFocus={e => !addError && (e.target.style.borderColor = '#3b82f6')}
                            onBlur={e => !addError && (e.target.style.borderColor = '#e2e8f0')}
                        />
                        {addError && <p style={{ fontSize: 13, color: '#ef4444', margin: '0 0 16px', display: 'flex', alignItems: 'center', gap: 6 }}><AlertCircle size={14} /> {addError}</p>}

                        <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
                            <button
                                onClick={() => setShowAddModal(false)}
                                style={{ flex: 1, padding: '12px', borderRadius: 12, fontWeight: 600, fontSize: 14, background: '#f1f5f9', color: '#64748b', border: 'none', cursor: 'pointer' }}
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleAddStudent}
                                disabled={addLoading}
                                style={{ flex: 1, padding: '12px', borderRadius: 12, fontWeight: 600, fontSize: 14, background: addLoading ? '#93c5fd' : '#3b82f6', color: 'white', border: 'none', cursor: addLoading ? 'wait' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}
                            >
                                {addLoading ? <><Loader2 size={16} style={{ animation: 'spin 1s linear infinite' }} /> Checking...</> : 'Add Student'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ClassManager;
