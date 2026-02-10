import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import {
    Plus, Search, User, FileText, LayoutDashboard, LogOut, ChevronRight,
    TrendingUp, Users, GraduationCap, FolderOpen, MessageSquare, CalendarDays,
    BookOpen, DollarSign, Calendar, Download, Eye, Shield, Award, Clock,
    AlertCircle, CheckCircle, XCircle, MapPin
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import AddStudentModal from '../../components/school/AddStudentModal';
import AddTeacherModal from '../../components/school/AddTeacherModal';
import { getAllStudents, getAllTeachers } from '../../supabase';

// Mock Data
const mockTeachers = {
    'TCH-001': {
        id: 'TCH-001', name: 'Dr. Sarah Williams', subject: 'Mathematics', fees: 45000,
        schedule: [
            { day: 'Monday', time: '9:00 AM - 10:30 AM', class: 'Class 10-A' },
            { day: 'Wednesday', time: '9:00 AM - 10:30 AM', class: 'Class 10-A' },
            { day: 'Friday', time: '9:00 AM - 10:30 AM', class: 'Class 12-B' },
        ],
    },
    'TCH-002': {
        id: 'TCH-002', name: 'Prof. John Anderson', subject: 'Physics', fees: 48000,
        schedule: [
            { day: 'Tuesday', time: '9:00 AM - 10:30 AM', class: 'Class 11-A' },
            { day: 'Thursday', time: '9:00 AM - 10:30 AM', class: 'Class 11-B' },
        ],
    },
};

const documents = [
    { id: '1', name: 'School Registration Certificate', type: 'PDF', category: 'Legal', uploadDate: '2024-01-15', size: '2.4 MB', icon: Shield },
    { id: '2', name: 'Academic Calendar 2024-25', type: 'PDF', category: 'Academic', uploadDate: '2024-03-01', size: '1.8 MB', icon: Calendar },
    { id: '3', name: 'Fee Structure Document', type: 'PDF', category: 'Financial', uploadDate: '2024-02-20', size: '540 KB', icon: FileText },
    { id: '4', name: 'Curriculum Guidelines', type: 'PDF', category: 'Academic', uploadDate: '2024-01-10', size: '4.2 MB', icon: BookOpen },
    { id: '5', name: 'Affiliation Certificate - CBSE', type: 'PDF', category: 'Legal', uploadDate: '2023-12-05', size: '1.1 MB', icon: Award },
];

const requests = [
    { id: '1', studentName: 'Rahul Sharma', prn: 'PRN-2024-001', type: 'Leave Request', status: 'Pending', date: '2024-03-15', priority: 'Medium', description: 'Medical leave for 3 days' },
    { id: '2', studentName: 'Priya Patel', prn: 'PRN-2024-002', type: 'Document Request', status: 'Approved', date: '2024-03-14', priority: 'Low', description: 'Bonafide certificate required' },
    { id: '3', studentName: 'Amit Kumar', prn: 'PRN-2024-003', type: 'Fee Concession', status: 'Pending', date: '2024-03-13', priority: 'High', description: 'Request for 20% fee reduction' },
    { id: '4', studentName: 'Sneha Reddy', prn: 'PRN-2024-004', type: 'Leave Request', status: 'Rejected', date: '2024-03-12', priority: 'Low', description: 'Family function leave' },
];

const events = [
    { id: '1', name: 'Annual Sports Day', type: 'Sports', date: '2024-04-15', time: '8:00 AM - 5:00 PM', venue: 'School Ground', status: 'Upcoming', description: 'Annual inter-house sports competition' },
    { id: '2', name: 'Parent-Teacher Meeting', type: 'Academic', date: '2024-03-25', time: '10:00 AM - 1:00 PM', venue: 'Auditorium', status: 'Upcoming', description: 'Mid-term progress discussion' },
    { id: '3', name: 'Annual Function', type: 'Cultural', date: '2024-05-20', time: '4:00 PM - 9:00 PM', venue: 'Main Auditorium', status: 'Upcoming', description: 'Cultural performances and prize distribution' },
    { id: '4', name: 'Medical Check-up', type: 'Health', date: '2024-03-20', time: '9:00 AM - 3:00 PM', venue: 'School Clinic', status: 'Completed', description: 'Annual health screening for all students' },
    { id: '5', name: 'Summer Vacation', type: 'Holiday', date: '2024-05-01', time: 'All Day', venue: 'N/A', status: 'Upcoming', description: 'Summer break begins' },
];

const categories = ['All', 'Legal', 'Academic', 'Financial', 'Policy'];

// ─── Blue/Purple + White Theme ──────────────────────────────────────
const C = {
    bg: '#f0f4ff',
    white: '#ffffff',
    surface: '#ffffff',
    border: '#e2e8f0',
    borderHover: '#c7d2fe',
    text: '#1e293b',
    textMuted: '#64748b',
    textDim: '#94a3b8',
    primary: '#4f46e5',
    primaryLight: '#6366f1',
    primarySoft: '#eef2ff',
    primaryGlow: 'rgba(79,70,229,0.15)',
    purple: '#7c3aed',
    purpleSoft: '#f5f3ff',
    green: '#059669',
    greenSoft: '#ecfdf5',
    greenText: '#065f46',
    amber: '#d97706',
    amberSoft: '#fffbeb',
    amberText: '#92400e',
    red: '#dc2626',
    redSoft: '#fef2f2',
    redText: '#991b1b',
    blue: '#2563eb',
    blueSoft: '#eff6ff',
    pink: '#db2777',
    pinkSoft: '#fdf2f8',
    sidebarGrad: 'linear-gradient(180deg, #4338ca 0%, #4f46e5 40%, #6366f1 100%)',
    radius: '16px',
    radiusSm: '12px',
    radiusXs: '8px',
    shadow: '0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(79,70,229,0.08)',
    shadowHover: '0 4px 24px rgba(79,70,229,0.14), 0 1px 4px rgba(0,0,0,0.06)',
};

const s = {
    page: { minHeight: '100vh', background: C.bg, display: 'flex', color: C.text, fontFamily: "'Inter','Segoe UI',system-ui,sans-serif" },

    // Sidebar
    sidebar: { width: 272, background: C.sidebarGrad, padding: '28px 16px', display: 'flex', flexDirection: 'column', position: 'sticky', top: 0, height: '100vh', boxShadow: '4px 0 24px rgba(67,56,202,0.15)' },
    sidebarLogo: { display: 'flex', alignItems: 'center', gap: 12, marginBottom: 40, padding: '0 8px' },
    logoIcon: { width: 44, height: 44, borderRadius: 14, background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center' },
    logoText: { fontWeight: 700, fontSize: 18, letterSpacing: '-0.02em', color: '#fff' },
    logoSub: { fontSize: 11, color: 'rgba(255,255,255,0.6)', marginTop: 2 },
    nav: { flex: 1, display: 'flex', flexDirection: 'column', gap: 4 },
    navBtn: { display: 'flex', alignItems: 'center', gap: 12, width: '100%', padding: '12px 14px', borderRadius: C.radiusSm, fontSize: 14, fontWeight: 500, border: 'none', cursor: 'pointer', transition: 'all 0.2s', background: 'transparent', color: 'rgba(255,255,255,0.7)', textAlign: 'left' },
    navBtnActive: { background: 'rgba(255,255,255,0.2)', color: '#fff', backdropFilter: 'blur(8px)', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' },
    sidebarFooter: { paddingTop: 20, borderTop: '1px solid rgba(255,255,255,0.15)' },
    userRow: { display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 },
    userAvatar: { width: 40, height: 40, borderRadius: C.radiusSm, background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' },
    logoutBtn: { display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'rgba(255,255,255,0.6)', background: 'none', border: 'none', cursor: 'pointer', padding: '8px', borderRadius: C.radiusXs, transition: 'all 0.2s', width: '100%' },

    // Main
    main: { flex: 1, padding: 32, overflowY: 'auto' },

    // Cards
    card: { background: C.white, borderRadius: C.radius, border: `1px solid ${C.border}`, padding: 28, boxShadow: C.shadow, transition: 'all 0.3s' },

    // Header
    headerWrap: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 32 },
    headerTag: { fontSize: 13, fontWeight: 600, color: C.primary, marginBottom: 6, letterSpacing: '0.04em', textTransform: 'uppercase' },
    headerTitle: { fontSize: 30, fontWeight: 700, color: C.text, letterSpacing: '-0.02em', lineHeight: 1.2 },
    headerSub: { fontSize: 14, color: C.textMuted, marginTop: 6 },
    primaryBtn: { display: 'flex', alignItems: 'center', gap: 8, padding: '12px 22px', background: `linear-gradient(135deg, ${C.primary}, ${C.primaryLight})`, color: '#fff', border: 'none', borderRadius: C.radiusSm, fontWeight: 600, fontSize: 14, cursor: 'pointer', boxShadow: `0 4px 16px ${C.primaryGlow}`, transition: 'all 0.2s' },

    // Stats
    statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20, marginBottom: 32 },
    statCard: { background: C.white, borderRadius: C.radius, border: `1px solid ${C.border}`, padding: 24, boxShadow: C.shadow, transition: 'all 0.3s', cursor: 'default' },
    statIconWrap: { width: 48, height: 48, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center' },
    statRow: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 },
    statBadge: { display: 'flex', alignItems: 'center', gap: 4, fontSize: 11, fontWeight: 600, padding: '4px 10px', borderRadius: 20 },
    statLabel: { fontSize: 13, color: C.textMuted, fontWeight: 500 },
    statValue: { fontSize: 32, fontWeight: 700, marginTop: 4, letterSpacing: '-0.02em', color: C.text },

    // Search
    searchSection: { display: 'flex', alignItems: 'center', gap: 14, marginBottom: 24 },
    searchIcon: { width: 42, height: 42, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center' },
    searchForm: { display: 'flex', gap: 12, maxWidth: 600 },
    searchInputWrap: { position: 'relative', flex: 1 },
    searchInput: { width: '100%', paddingLeft: 44, paddingRight: 16, paddingTop: 14, paddingBottom: 14, borderRadius: C.radiusSm, border: `1px solid ${C.border}`, background: '#f8fafc', color: C.text, fontSize: 14, outline: 'none', transition: 'all 0.2s' },
    searchInputIcon: { position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: C.textDim },
    searchBtn: { display: 'flex', alignItems: 'center', gap: 8, padding: '14px 24px', background: C.text, color: '#fff', border: 'none', borderRadius: C.radiusSm, fontWeight: 600, fontSize: 14, cursor: 'pointer', transition: 'all 0.2s' },

    // Teacher
    teacherGrid: { display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 20, marginTop: 24 },
    profileCard: { display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 },
    profileAvatar: { width: 64, height: 64, borderRadius: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', border: `1px solid ${C.border}` },
    infoRow: { display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px', borderRadius: C.radiusSm, background: '#f8fafc', marginBottom: 8, border: `1px solid ${C.border}` },

    // Table
    table: { width: '100%', borderCollapse: 'collapse' },
    th: { textAlign: 'left', padding: '14px 16px', fontSize: 12, fontWeight: 600, color: C.textMuted, textTransform: 'uppercase', letterSpacing: '0.06em', borderBottom: `2px solid ${C.border}` },
    td: { padding: '14px 16px', fontSize: 14, borderBottom: `1px solid ${C.border}` },
    tdBold: { fontWeight: 600, color: C.text },

    // Docs
    filterWrap: { display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 20 },
    filterBtn: { padding: '8px 18px', borderRadius: 20, fontSize: 13, fontWeight: 500, border: `1px solid ${C.border}`, cursor: 'pointer', transition: 'all 0.2s', background: '#f8fafc', color: C.textMuted },
    filterBtnActive: { background: C.primary, color: '#fff', border: `1px solid ${C.primary}`, boxShadow: `0 2px 12px ${C.primaryGlow}` },
    docGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16, marginTop: 24 },
    docCard: { background: C.white, borderRadius: C.radius, border: `1px solid ${C.border}`, padding: 20, boxShadow: C.shadow, transition: 'all 0.3s' },
    docHeader: { display: 'flex', gap: 14 },
    docIcon: { width: 48, height: 48, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
    docFooter: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 16, paddingTop: 16, borderTop: `1px solid ${C.border}` },
    iconBtn: { width: 36, height: 36, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'transparent', border: 'none', cursor: 'pointer', transition: 'all 0.2s' },

    // Requests
    requestCard: { background: C.white, borderRadius: C.radius, border: `1px solid ${C.border}`, padding: 24, boxShadow: C.shadow, transition: 'all 0.3s', marginBottom: 12 },
    reqTop: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' },
    reqUser: { display: 'flex', gap: 14 },
    reqAvatar: { width: 48, height: 48, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center' },
    reqStatus: { display: 'flex', alignItems: 'center', gap: 6, padding: '5px 14px', borderRadius: 20, fontSize: 12, fontWeight: 600 },
    reqBottom: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 16, paddingTop: 16, borderTop: `1px solid ${C.border}` },
    pillBadge: { padding: '4px 12px', borderRadius: 20, fontSize: 12, fontWeight: 500, background: '#f1f5f9', color: C.textMuted },
    approveBtn: { padding: '8px 18px', borderRadius: 10, fontSize: 13, fontWeight: 600, border: 'none', cursor: 'pointer', transition: 'all 0.2s', background: C.green, color: '#fff' },
    rejectBtn: { padding: '8px 18px', borderRadius: 10, fontSize: 13, fontWeight: 600, border: 'none', cursor: 'pointer', transition: 'all 0.2s', background: C.red, color: '#fff' },

    // Events
    eventCard: { background: C.white, borderRadius: C.radius, border: `1px solid ${C.border}`, padding: 24, boxShadow: C.shadow, transition: 'all 0.3s', display: 'flex', gap: 20, marginBottom: 12 },
    eventDate: { width: 68, height: 68, borderRadius: 18, background: `linear-gradient(135deg, ${C.primary}, ${C.purple})`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#fff', flexShrink: 0 },
    eventDateNum: { fontSize: 26, fontWeight: 700, lineHeight: 1 },
    eventDateMon: { fontSize: 11, textTransform: 'uppercase', fontWeight: 600, opacity: 0.85, marginTop: 2 },
    eventMeta: { display: 'flex', alignItems: 'center', gap: 20, marginTop: 12 },
    eventMetaItem: { display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: C.textMuted },
};

// Status helpers
const statusStyles = {
    Pending: { background: C.amberSoft, color: C.amberText },
    Approved: { background: C.greenSoft, color: C.greenText },
    Rejected: { background: C.redSoft, color: C.redText },
};
const priorityStyles = {
    High: { background: C.redSoft, color: C.redText },
    Medium: { background: C.amberSoft, color: C.amberText },
    Low: { background: '#f1f5f9', color: C.textMuted },
};
const eventTypeStyles = {
    Sports: { background: C.blueSoft, color: C.blue },
    Academic: { background: C.purpleSoft, color: C.purple },
    Cultural: { background: C.pinkSoft, color: C.pink },
    Health: { background: C.greenSoft, color: C.green },
    Holiday: { background: C.amberSoft, color: C.amber },
};

const SchoolDashboard = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [searchPrn, setSearchPrn] = useState('');
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isAddTeacherModalOpen, setIsAddTeacherModalOpen] = useState(false);
    const [activeNav, setActiveNav] = useState('students');
    const [teacherSearchId, setTeacherSearchId] = useState('');
    const [teacher, setTeacher] = useState(null);
    const [teacherNotFound, setTeacherNotFound] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [totalStudents, setTotalStudents] = useState(0);
    const [totalTeachers, setTotalTeachers] = useState(0);

    // Fetch counts from Supabase on mount
    useEffect(() => {
        const fetchCounts = async () => {
            const [studentsResult, teachersResult] = await Promise.all([
                getAllStudents(),
                getAllTeachers()
            ]);
            if (studentsResult.success) setTotalStudents(studentsResult.data.length);
            if (teachersResult.success) setTotalTeachers(teachersResult.data.length);
        };
        fetchCounts();
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchPrn) navigate(`/school/student/${searchPrn}`);
    };

    const handleTeacherSearch = async (e) => {
        e.preventDefault();
        const searchId = teacherSearchId.trim().toUpperCase();

        // First check mockTeachers for TCH-001, TCH-002
        const found = mockTeachers[searchId];
        if (found) {
            setTeacher(found);
            setTeacherNotFound(false);
            return;
        }

        // If not in mockTeachers, check Supabase
        try {
            const { getTeacher } = await import('../../supabase');
            const result = await getTeacher(teacherSearchId.trim());

            if (result.success && result.data) {
                // Format Supabase data to match mockTeachers format
                setTeacher({
                    id: result.data.teacher_id,
                    name: result.data.name,
                    subject: result.data.subject || 'Not specified',
                    fees: result.data.annual_salary || 0,
                    email: result.data.email,
                    assignedClass: result.data.class_assign,
                    schedule: [] // No schedule in Supabase yet
                });
                setTeacherNotFound(false);
            } else {
                setTeacher(null);
                setTeacherNotFound(true);
            }
        } catch (err) {
            console.error('Error searching teacher:', err);
            setTeacher(null);
            setTeacherNotFound(true);
        }
    };

    const filteredDocuments = selectedCategory === 'All' ? documents : documents.filter(doc => doc.category === selectedCategory);

    const getStatusIcon = (status) => {
        switch (status) {
            case 'Pending': return Clock;
            case 'Approved': return CheckCircle;
            case 'Rejected': return XCircle;
            default: return AlertCircle;
        }
    };

    const navItems = [
        { id: 'students', label: 'Students', icon: User },
        { id: 'teachers', label: 'Teachers', icon: GraduationCap },
        { id: 'documents', label: 'Documents', icon: FolderOpen },
        { id: 'requests', label: 'Requests', icon: MessageSquare },
        { id: 'events', label: 'Events & Functions', icon: CalendarDays },
        { id: 'reports', label: 'Reports', icon: FileText },
    ];

    const renderContent = () => {
        switch (activeNav) {
            case 'students':
                return (
                    <>
                        <header style={s.headerWrap}>
                            <div>
                                <p style={s.headerTag}>Welcome back</p>
                                <h1 style={s.headerTitle}>School Dashboard</h1>
                                <p style={s.headerSub}>Manage your school operations efficiently</p>
                            </div>
                            <button style={s.primaryBtn} onClick={() => setIsAddModalOpen(true)}>
                                <Plus style={{ width: 16, height: 16 }} /> Add New Student
                            </button>
                        </header>

                        <div style={s.statsGrid}>
                            {[
                                { icon: Users, iconBg: C.primarySoft, iconColor: C.primary, label: 'Total Students', value: totalStudents.toLocaleString(), badge: 'Live', badgeBg: C.greenSoft, badgeColor: C.greenText },
                                { icon: GraduationCap, iconBg: C.purpleSoft, iconColor: C.purple, label: 'Teachers', value: totalTeachers.toString(), badge: 'Live', badgeBg: C.greenSoft, badgeColor: C.greenText },
                                { icon: TrendingUp, iconBg: C.greenSoft, iconColor: C.green, label: 'Attendance Rate', value: '96%', badge: 'Today', badgeBg: '#f1f5f9', badgeColor: C.textMuted },
                            ].map((stat, i) => (
                                <div key={i} style={s.statCard}
                                    onMouseEnter={(e) => { e.currentTarget.style.boxShadow = C.shadowHover; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                                    onMouseLeave={(e) => { e.currentTarget.style.boxShadow = C.shadow; e.currentTarget.style.transform = 'none'; }}>
                                    <div style={s.statRow}>
                                        <div style={{ ...s.statIconWrap, background: stat.iconBg }}>
                                            <stat.icon style={{ width: 22, height: 22, color: stat.iconColor }} />
                                        </div>
                                        <span style={{ ...s.statBadge, background: stat.badgeBg, color: stat.badgeColor }}>
                                            {stat.badge.startsWith('+') && <TrendingUp style={{ width: 12, height: 12 }} />}{stat.badge}
                                        </span>
                                    </div>
                                    <p style={s.statLabel}>{stat.label}</p>
                                    <p style={{ ...s.statValue, color: stat.label === 'Attendance Rate' ? C.green : C.text }}>{stat.value}</p>
                                </div>
                            ))}
                        </div>

                        <div style={s.card}>
                            <div style={s.searchSection}>
                                <div style={{ ...s.searchIcon, background: C.primarySoft }}>
                                    <Search style={{ width: 20, height: 20, color: C.primary }} />
                                </div>
                                <div>
                                    <h2 style={{ fontSize: 17, fontWeight: 600, color: C.text }}>Find Student</h2>
                                    <p style={{ fontSize: 13, color: C.textMuted }}>Search by PRN number to view student details</p>
                                </div>
                            </div>
                            <form onSubmit={handleSearch} style={s.searchForm}>
                                <div style={s.searchInputWrap}>
                                    <Search style={{ ...s.searchInputIcon, width: 18, height: 18 }} />
                                    <input style={s.searchInput} placeholder="Enter Student PRN Number" value={searchPrn} onChange={(e) => setSearchPrn(e.target.value)} />
                                </div>
                                <button type="submit" style={s.searchBtn}>
                                    <Search style={{ width: 16, height: 16 }} /> Search Record
                                </button>
                            </form>
                        </div>
                    </>
                );

            case 'teachers':
                return (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                        {/* Add Teacher Section */}
                        <div style={s.card}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                                    <div style={{ ...s.searchIcon, background: C.purpleSoft }}>
                                        <Users style={{ width: 20, height: 20, color: C.purple }} />
                                    </div>
                                    <div>
                                        <h2 style={{ fontSize: 17, fontWeight: 600, color: C.text }}>Teacher Management</h2>
                                        <p style={{ fontSize: 13, color: C.textMuted }}>Add and manage teacher accounts</p>
                                    </div>
                                </div>
                                <button style={s.primaryBtn} onClick={() => setIsAddTeacherModalOpen(true)}>
                                    <Plus style={{ width: 16, height: 16 }} /> Add New Teacher
                                </button>
                            </div>
                        </div>

                        {/* Search Teacher Section */}
                        <div style={s.card}>
                            <div style={s.searchSection}>
                                <div style={{ ...s.searchIcon, background: C.primarySoft }}>
                                    <Search style={{ width: 20, height: 20, color: C.primary }} />
                                </div>
                                <div>
                                    <h2 style={{ fontSize: 17, fontWeight: 600, color: C.text }}>Find Teacher</h2>
                                    <p style={{ fontSize: 13, color: C.textMuted }}>Search by Teacher ID (Try: TCH-001 or TCH-002)</p>
                                </div>
                            </div>
                            <form onSubmit={handleTeacherSearch} style={s.searchForm}>
                                <div style={s.searchInputWrap}>
                                    <Search style={{ ...s.searchInputIcon, width: 18, height: 18 }} />
                                    <input style={s.searchInput} placeholder="Enter Teacher ID (e.g., TCH-001)" value={teacherSearchId} onChange={(e) => setTeacherSearchId(e.target.value)} />
                                </div>
                                <button type="submit" style={s.searchBtn}><Search style={{ width: 16, height: 16 }} /> Search</button>
                            </form>
                            {teacherNotFound && <p style={{ marginTop: 16, fontSize: 13, color: C.red }}>No teacher found with ID: {teacherSearchId}</p>}
                        </div>

                        {teacher && (
                            <div style={s.teacherGrid}>
                                <div style={s.card}>
                                    <div style={s.profileCard}>
                                        <div style={{ ...s.profileAvatar, background: C.primarySoft }}>
                                            <User style={{ width: 30, height: 30, color: C.primary }} />
                                        </div>
                                        <div>
                                            <h3 style={{ fontSize: 17, fontWeight: 600, color: C.text }}>{teacher.name}</h3>
                                            <p style={{ fontSize: 13, color: C.textMuted }}>ID: {teacher.id}</p>
                                        </div>
                                    </div>
                                    <div style={s.infoRow}>
                                        <BookOpen style={{ width: 18, height: 18, color: C.primary }} />
                                        <div><p style={{ fontSize: 11, color: C.textDim }}>Subject</p><p style={{ fontSize: 14, fontWeight: 500, color: C.text }}>{teacher.subject}</p></div>
                                    </div>
                                    <div style={s.infoRow}>
                                        <DollarSign style={{ width: 18, height: 18, color: C.green }} />
                                        <div><p style={{ fontSize: 11, color: C.textDim }}>Annual Salary</p><p style={{ fontSize: 14, fontWeight: 500, color: C.text }}>₹{teacher.fees.toLocaleString()}</p></div>
                                    </div>
                                </div>

                                <div style={s.card}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
                                        <div style={{ ...s.searchIcon, background: C.purpleSoft }}>
                                            <Calendar style={{ width: 20, height: 20, color: C.purple }} />
                                        </div>
                                        <h3 style={{ fontSize: 17, fontWeight: 600, color: C.text }}>Weekly Schedule</h3>
                                    </div>
                                    <table style={s.table}>
                                        <thead><tr><th style={s.th}>Day</th><th style={s.th}>Time</th><th style={s.th}>Class</th></tr></thead>
                                        <tbody>
                                            {teacher.schedule.map((slot, i) => (
                                                <tr key={i} style={{ transition: 'background 0.2s' }}
                                                    onMouseEnter={(e) => (e.currentTarget.style.background = '#f8fafc')}
                                                    onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}>
                                                    <td style={{ ...s.td, ...s.tdBold }}>{slot.day}</td>
                                                    <td style={{ ...s.td, color: C.textMuted }}>{slot.time}</td>
                                                    <td style={s.td}>
                                                        <span style={{ padding: '4px 12px', borderRadius: 20, background: C.primarySoft, color: C.primary, fontSize: 12, fontWeight: 500 }}>{slot.class}</span>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}
                    </div>
                );

            case 'documents':
                return (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                        <div style={s.card}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                                    <div style={{ ...s.searchIcon, background: C.primarySoft }}>
                                        <FileText style={{ width: 20, height: 20, color: C.primary }} />
                                    </div>
                                    <div>
                                        <h2 style={{ fontSize: 17, fontWeight: 600, color: C.text }}>School Documents</h2>
                                        <p style={{ fontSize: 13, color: C.textMuted }}>Access important school documents</p>
                                    </div>
                                </div>
                                <button style={s.primaryBtn}><FileText style={{ width: 16, height: 16 }} /> Upload Document</button>
                            </div>
                            <div style={s.filterWrap}>
                                {categories.map((cat) => (
                                    <button key={cat} onClick={() => setSelectedCategory(cat)}
                                        style={{ ...s.filterBtn, ...(selectedCategory === cat ? s.filterBtnActive : {}) }}>
                                        {cat}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div style={s.docGrid}>
                            {filteredDocuments.map((doc) => (
                                <div key={doc.id} style={s.docCard}
                                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = C.borderHover; e.currentTarget.style.boxShadow = C.shadowHover; }}
                                    onMouseLeave={(e) => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.boxShadow = C.shadow; }}>
                                    <div style={s.docHeader}>
                                        <div style={{ ...s.docIcon, background: C.primarySoft }}>
                                            <doc.icon style={{ width: 22, height: 22, color: C.primary }} />
                                        </div>
                                        <div style={{ flex: 1, minWidth: 0 }}>
                                            <h3 style={{ fontSize: 14, fontWeight: 600, color: C.text, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{doc.name}</h3>
                                            <p style={{ fontSize: 12, color: C.textDim, marginTop: 4 }}>{doc.type} • {doc.size}</p>
                                            <span style={{ ...s.pillBadge, display: 'inline-block', marginTop: 8 }}>{doc.category}</span>
                                        </div>
                                    </div>
                                    <div style={s.docFooter}>
                                        <span style={{ fontSize: 12, color: C.textDim }}>Uploaded: {new Date(doc.uploadDate).toLocaleDateString()}</span>
                                        <div style={{ display: 'flex', gap: 6 }}>
                                            <button style={s.iconBtn} title="Preview"
                                                onMouseEnter={(e) => (e.currentTarget.style.background = '#f1f5f9')}
                                                onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}>
                                                <Eye style={{ width: 16, height: 16, color: C.textMuted }} />
                                            </button>
                                            <button style={s.iconBtn} title="Download"
                                                onMouseEnter={(e) => (e.currentTarget.style.background = C.primarySoft)}
                                                onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}>
                                                <Download style={{ width: 16, height: 16, color: C.primary }} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                );

            case 'requests':
                return (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                        <div style={s.card}>
                            <div style={s.searchSection}>
                                <div style={{ ...s.searchIcon, background: C.primarySoft }}>
                                    <MessageSquare style={{ width: 20, height: 20, color: C.primary }} />
                                </div>
                                <div>
                                    <h2 style={{ fontSize: 17, fontWeight: 600, color: C.text }}>Student Requests</h2>
                                    <p style={{ fontSize: 13, color: C.textMuted }}>Manage student requests and requirements</p>
                                </div>
                            </div>
                        </div>

                        {requests.map((req) => {
                            const StatusIcon = getStatusIcon(req.status);
                            return (
                                <div key={req.id} style={s.requestCard}
                                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = C.borderHover; e.currentTarget.style.boxShadow = C.shadowHover; }}
                                    onMouseLeave={(e) => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.boxShadow = C.shadow; }}>
                                    <div style={s.reqTop}>
                                        <div style={s.reqUser}>
                                            <div style={{ ...s.reqAvatar, background: C.primarySoft }}>
                                                <User style={{ width: 22, height: 22, color: C.primary }} />
                                            </div>
                                            <div>
                                                <h3 style={{ fontSize: 15, fontWeight: 600, color: C.text }}>{req.studentName}</h3>
                                                <p style={{ fontSize: 13, color: C.textMuted }}>PRN: {req.prn}</p>
                                                <p style={{ fontSize: 13, color: C.textMuted, marginTop: 8 }}>{req.description}</p>
                                            </div>
                                        </div>
                                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8 }}>
                                            <span style={{ ...s.reqStatus, ...(statusStyles[req.status] || {}) }}>
                                                <StatusIcon style={{ width: 13, height: 13 }} /> {req.status}
                                            </span>
                                            <span style={{ fontSize: 12, color: C.textDim }}>{new Date(req.date).toLocaleDateString()}</span>
                                        </div>
                                    </div>
                                    <div style={s.reqBottom}>
                                        <div style={{ display: 'flex', gap: 8 }}>
                                            <span style={s.pillBadge}>{req.type}</span>
                                            <span style={{ ...s.pillBadge, ...(priorityStyles[req.priority] || {}) }}>{req.priority} Priority</span>
                                        </div>
                                        {req.status === 'Pending' && (
                                            <div style={{ display: 'flex', gap: 8 }}>
                                                <button style={s.approveBtn}>Approve</button>
                                                <button style={s.rejectBtn}>Reject</button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                );

            case 'events':
                return (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                        <div style={s.card}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                                    <div style={{ ...s.searchIcon, background: C.primarySoft }}>
                                        <CalendarDays style={{ width: 20, height: 20, color: C.primary }} />
                                    </div>
                                    <div>
                                        <h2 style={{ fontSize: 17, fontWeight: 600, color: C.text }}>Events & Functions</h2>
                                        <p style={{ fontSize: 13, color: C.textMuted }}>Manage school events, functions, and holidays</p>
                                    </div>
                                </div>
                                <button style={s.primaryBtn}><Plus style={{ width: 16, height: 16 }} /> Add Event</button>
                            </div>
                        </div>

                        {events.map((event) => (
                            <div key={event.id} style={s.eventCard}
                                onMouseEnter={(e) => { e.currentTarget.style.borderColor = C.borderHover; e.currentTarget.style.boxShadow = C.shadowHover; }}
                                onMouseLeave={(e) => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.boxShadow = C.shadow; }}>
                                <div style={s.eventDate}>
                                    <span style={s.eventDateNum}>{new Date(event.date).getDate()}</span>
                                    <span style={s.eventDateMon}>{new Date(event.date).toLocaleString('default', { month: 'short' })}</span>
                                </div>
                                <div style={{ flex: 1 }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                        <div>
                                            <h3 style={{ fontSize: 17, fontWeight: 600, color: C.text }}>{event.name}</h3>
                                            <p style={{ fontSize: 13, color: C.textMuted, marginTop: 4 }}>{event.description}</p>
                                        </div>
                                        <span style={{ ...s.reqStatus, ...(eventTypeStyles[event.type] || {}) }}>{event.type}</span>
                                    </div>
                                    <div style={s.eventMeta}>
                                        <div style={s.eventMetaItem}><Clock style={{ width: 15, height: 15 }} />{event.time}</div>
                                        <div style={s.eventMetaItem}><MapPin style={{ width: 15, height: 15 }} />{event.venue}</div>
                                        <span style={{ ...s.pillBadge, ...(event.status === 'Completed' ? { background: C.greenSoft, color: C.greenText } : { background: C.blueSoft, color: C.blue }) }}>
                                            {event.status}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                );

            case 'reports':
                return (
                    <div style={s.card}>
                        <div style={s.searchSection}>
                            <div style={{ ...s.searchIcon, background: C.primarySoft }}>
                                <FileText style={{ width: 20, height: 20, color: C.primary }} />
                            </div>
                            <div>
                                <h2 style={{ fontSize: 17, fontWeight: 600, color: C.text }}>Reports</h2>
                                <p style={{ fontSize: 13, color: C.textMuted }}>Generate and view school reports</p>
                            </div>
                        </div>
                        <p style={{ color: C.textMuted }}>Reports section coming soon...</p>
                    </div>
                );

            default: return null;
        }
    };

    return (
        <div style={s.page}>
            <aside style={s.sidebar}>
                <div style={s.sidebarLogo}>
                    <div style={s.logoIcon}>
                        <LayoutDashboard style={{ width: 22, height: 22, color: '#fff' }} />
                    </div>
                    <div>
                        <div style={s.logoText}>EduPortal</div>
                        <div style={s.logoSub}>School Management</div>
                    </div>
                </div>

                <nav style={s.nav}>
                    {navItems.map((item) => (
                        <button key={item.id} onClick={() => setActiveNav(item.id)}
                            style={{ ...s.navBtn, ...(activeNav === item.id ? s.navBtnActive : {}) }}
                            onMouseEnter={(e) => { if (activeNav !== item.id) { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = '#fff'; } }}
                            onMouseLeave={(e) => { if (activeNav !== item.id) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(255,255,255,0.7)'; } }}>
                            <item.icon style={{ width: 18, height: 18 }} />
                            <span style={{ flex: 1 }}>{item.label}</span>
                            <ChevronRight style={{ width: 15, height: 15, transition: 'transform 0.2s', transform: activeNav === item.id ? 'rotate(90deg)' : 'none' }} />
                        </button>
                    ))}
                </nav>

                <div style={s.sidebarFooter}>
                    <div style={s.userRow}>
                        <div style={s.userAvatar}><User style={{ width: 18, height: 18, color: 'rgba(255,255,255,0.8)' }} /></div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                            <p style={{ fontSize: 14, fontWeight: 500, color: '#fff', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>Principal Johnson</p>
                            <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>Administrator</p>
                        </div>
                    </div>
                    <button style={s.logoutBtn} onClick={() => { logout(); navigate('/'); }}
                        onMouseEnter={(e) => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; }}
                        onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.6)'; e.currentTarget.style.background = 'none'; }}>
                        <LogOut style={{ width: 16, height: 16 }} /> Sign out
                    </button>
                </div>
            </aside>

            <main style={s.main}>{renderContent()}</main>

            <AddStudentModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} />
            <AddTeacherModal
                isOpen={isAddTeacherModalOpen}
                onClose={() => setIsAddTeacherModalOpen(false)}
                schoolId={user?.uid}
                onSuccess={() => console.log('Teacher added successfully')}
            />
        </div>
    );
};

export default SchoolDashboard;
