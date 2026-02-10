import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { Users, ArrowRight, BookOpen, Clock, LogOut, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const TeacherDashboard = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const classes = [
        { id: '5-A', name: 'Class 5-A', subject: 'Science', students: 45, nextClass: '10:00 AM' },
        { id: '4-B', name: 'Class 4-B', subject: 'Mathematics', students: 38, nextClass: '11:45 AM' },
        { id: '3-A', name: 'Class 3-A', subject: 'Science', students: 40, nextClass: '02:00 PM' },
    ];

    const stats = [
        { label: 'Total Students', value: '123', icon: Users, bg: '#3b82f6', shadow: 'rgba(59,130,246,0.3)' },
        { label: 'Classes Today', value: '4', icon: BookOpen, bg: '#10b981', shadow: 'rgba(16,185,129,0.3)' },
        { label: 'Pending Tasks', value: '12', icon: Clock, bg: '#f59e0b', shadow: 'rgba(245,158,11,0.3)' },
    ];

    return (
        <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}>
            {/* Header */}
            <header style={{
                background: 'rgba(255,255,255,0.85)',
                backdropFilter: 'blur(16px)',
                borderBottom: '1px solid #e2e8f0',
                position: 'sticky',
                top: 0,
                zIndex: 30,
            }}>
                <div style={{
                    maxWidth: 1280,
                    margin: '0 auto',
                    padding: '0 24px',
                    height: 64,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <div style={{
                            padding: 8,
                            background: '#3b82f6',
                            borderRadius: 12,
                            color: 'white',
                            display: 'flex',
                            boxShadow: '0 4px 12px rgba(59,130,246,0.25)',
                        }}>
                            <BookOpen size={20} />
                        </div>
                        <div>
                            <h1 style={{ fontSize: 18, fontWeight: 700, color: '#0f172a', margin: 0, lineHeight: 1.2 }}>Teacher Portal</h1>
                            <p style={{ fontSize: 12, color: '#64748b', margin: 0, fontWeight: 500 }}>Welcome, {user?.name || 'Ms. Sharma'}</p>
                        </div>
                    </div>
                    <button
                        onClick={() => { logout(); navigate('/'); }}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 8,
                            padding: '8px 16px',
                            fontSize: 14,
                            fontWeight: 500,
                            color: '#64748b',
                            background: 'transparent',
                            border: 'none',
                            borderRadius: 12,
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                        }}
                        onMouseEnter={e => { e.currentTarget.style.color = '#dc2626'; e.currentTarget.style.background = '#fef2f2'; }}
                        onMouseLeave={e => { e.currentTarget.style.color = '#64748b'; e.currentTarget.style.background = 'transparent'; }}
                    >
                        <LogOut size={16} />
                        Sign Out
                    </button>
                </div>
            </header>

            <main style={{ maxWidth: 1280, margin: '0 auto', padding: '32px 24px' }}>
                {/* Hero */}
                <div style={{
                    position: 'relative',
                    overflow: 'hidden',
                    borderRadius: 16,
                    background: 'linear-gradient(135deg, #3b82f6, #6366f1, #3b82f6)',
                    padding: 32,
                    color: 'white',
                    marginBottom: 40,
                    boxShadow: '0 8px 32px rgba(59,130,246,0.2)',
                }}>
                    <div style={{ position: 'absolute', top: -40, right: -40, width: 160, height: 160, background: 'rgba(255,255,255,0.1)', borderRadius: '50%', filter: 'blur(40px)' }} />
                    <div style={{ position: 'absolute', bottom: -40, left: -40, width: 128, height: 128, background: 'rgba(255,255,255,0.1)', borderRadius: '50%', filter: 'blur(40px)' }} />
                    <div style={{ position: 'relative', zIndex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                            <Sparkles size={20} />
                            <span style={{ fontSize: 13, fontWeight: 700, opacity: 0.9, textTransform: 'uppercase', letterSpacing: 2 }}>Dashboard</span>
                        </div>
                        <h2 style={{ fontSize: 28, fontWeight: 700, margin: 0 }}>Good morning, {user?.name || 'Ms. Sharma'}!</h2>
                        <p style={{ marginTop: 8, fontSize: 14, opacity: 0.8, maxWidth: 400 }}>You have 4 classes scheduled today. Stay organized and make it a great day.</p>
                    </div>
                </div>

                {/* Stats */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20, marginBottom: 40 }}>
                    {stats.map((stat, i) => (
                        <div key={i} style={{
                            background: 'white',
                            padding: 24,
                            borderRadius: 16,
                            border: '1px solid #f1f5f9',
                            transition: 'all 0.3s',
                            cursor: 'default',
                        }}
                            onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.06)'; e.currentTarget.style.borderColor = '#e0e7ff'; }}
                            onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = '#f1f5f9'; }}
                        >
                            <div style={{
                                width: 48, height: 48, borderRadius: 12,
                                background: stat.bg, display: 'flex', alignItems: 'center', justifyContent: 'center',
                                color: 'white', marginBottom: 16, boxShadow: `0 4px 12px ${stat.shadow}`,
                            }}>
                                <stat.icon size={24} />
                            </div>
                            <p style={{ fontSize: 14, fontWeight: 500, color: '#64748b', margin: 0 }}>{stat.label}</p>
                            <h3 style={{ fontSize: 30, fontWeight: 800, color: '#1e293b', margin: '4px 0 0' }}>{stat.value}</h3>
                        </div>
                    ))}
                </div>

                {/* Classes header */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
                    <div>
                        <h2 style={{ fontSize: 24, fontWeight: 700, color: '#0f172a', margin: 0 }}>Your Classes</h2>
                        <p style={{ fontSize: 14, color: '#64748b', marginTop: 4 }}>Select a class to manage attendance and marks.</p>
                    </div>
                    <button style={{
                        color: '#3b82f6', fontWeight: 600, fontSize: 14, background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'none',
                    }}
                        onMouseEnter={e => e.currentTarget.style.textDecoration = 'underline'}
                        onMouseLeave={e => e.currentTarget.style.textDecoration = 'none'}
                    >View Schedule</button>
                </div>

                {/* Class Cards */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
                    {classes.map((cls) => (
                        <div
                            key={cls.id}
                            onClick={() => navigate(`/teacher/class/${cls.id}`)}
                            style={{
                                background: 'white',
                                borderRadius: 16,
                                border: '1px solid #f1f5f9',
                                overflow: 'hidden',
                                cursor: 'pointer',
                                transition: 'all 0.3s',
                                position: 'relative',
                            }}
                            onMouseEnter={e => {
                                e.currentTarget.style.boxShadow = '0 16px 48px rgba(59,130,246,0.1)';
                                e.currentTarget.style.transform = 'translateY(-4px)';
                                e.currentTarget.style.borderColor = '#bfdbfe';
                                const bar = e.currentTarget.querySelector('[data-bar]');
                                if (bar) bar.style.transform = 'scaleX(1)';
                                const idBox = e.currentTarget.querySelector('[data-id]');
                                if (idBox) { idBox.style.background = '#3b82f6'; idBox.style.color = 'white'; }
                                const arrow = e.currentTarget.querySelector('[data-arrow]');
                                if (arrow) { arrow.style.background = '#3b82f6'; arrow.style.color = 'white'; }
                                const title = e.currentTarget.querySelector('[data-title]');
                                if (title) title.style.color = '#3b82f6';
                            }}
                            onMouseLeave={e => {
                                e.currentTarget.style.boxShadow = 'none';
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.borderColor = '#f1f5f9';
                                const bar = e.currentTarget.querySelector('[data-bar]');
                                if (bar) bar.style.transform = 'scaleX(0)';
                                const idBox = e.currentTarget.querySelector('[data-id]');
                                if (idBox) { idBox.style.background = '#f8fafc'; idBox.style.color = '#334155'; }
                                const arrow = e.currentTarget.querySelector('[data-arrow]');
                                if (arrow) { arrow.style.background = '#f8fafc'; arrow.style.color = '#cbd5e1'; }
                                const title = e.currentTarget.querySelector('[data-title]');
                                if (title) title.style.color = '#0f172a';
                            }}
                        >
                            <div data-bar style={{
                                height: 4, background: 'linear-gradient(to right, #3b82f6, #6366f1)',
                                transformOrigin: 'left', transform: 'scaleX(0)', transition: 'transform 0.5s',
                            }} />
                            <div style={{ padding: 24 }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
                                    <div data-id style={{
                                        width: 56, height: 56, borderRadius: 16, background: '#f8fafc', color: '#334155',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        fontWeight: 700, fontSize: 18, transition: 'all 0.3s', boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.05)',
                                    }}>{cls.id}</div>
                                    <span style={{
                                        display: 'inline-flex', alignItems: 'center', gap: 6,
                                        padding: '6px 12px', borderRadius: 20, fontSize: 12, fontWeight: 600,
                                        background: '#f8fafc', color: '#64748b', border: '1px solid #e2e8f0',
                                    }}>
                                        <Users size={12} />{cls.students}
                                    </span>
                                </div>

                                <h3 data-title style={{ fontSize: 20, fontWeight: 700, color: '#0f172a', margin: '0 0 6px', transition: 'color 0.2s' }}>{cls.name}</h3>
                                <span style={{
                                    display: 'inline-block', background: '#eff6ff', color: '#1d4ed8',
                                    padding: '4px 10px', borderRadius: 6, fontSize: 11, fontWeight: 700,
                                    textTransform: 'uppercase', letterSpacing: 1,
                                }}>{cls.subject}</span>

                                <div style={{
                                    marginTop: 24, paddingTop: 16, borderTop: '1px solid #f1f5f9',
                                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                                }}>
                                    <div>
                                        <span style={{ fontSize: 11, color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1.5 }}>Next Class</span>
                                        <span style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 2, fontSize: 14, fontWeight: 700, color: '#10b981' }}>
                                            <Clock size={14} />{cls.nextClass}
                                        </span>
                                    </div>
                                    <div data-arrow style={{
                                        width: 36, height: 36, borderRadius: '50%', background: '#f8fafc',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        color: '#cbd5e1', transition: 'all 0.3s',
                                    }}>
                                        <ArrowRight size={16} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
};

export default TeacherDashboard;
