import React, { useState } from 'react';
import { X, UserPlus, Mail, Lock, User, BookOpen, Loader2, CheckCircle, AlertCircle, Hash } from 'lucide-react';
import { addTeacher } from '../../supabase';
import { createTeacherAccount } from '../../firebase';

const AddTeacherModal = ({ isOpen, onClose, schoolId, onSuccess }) => {
    const [formData, setFormData] = useState({
        teacherId: '',
        name: '',
        email: '',
        password: '',
        assignedClass: '',
        subject: '',
        annualSalary: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        if (formData.password.length < 6) {
            setError('Password must be at least 6 characters');
            setLoading(false);
            return;
        }

        try {
            // STEP 1: Save to Supabase FIRST (fast and reliable)
            const dbResult = await addTeacher({
                teacherId: formData.teacherId,
                name: formData.name,
                email: formData.email,
                assignedClass: formData.assignedClass,
                subject: formData.subject,
                annualSalary: formData.annualSalary ? parseFloat(formData.annualSalary) : null,
                schoolId: schoolId
            });

            if (!dbResult.success) {
                setError(dbResult.error || 'Failed to save teacher data');
                setLoading(false);
                return;
            }

            // Data saved! Show success immediately
            setSuccess(true);
            setLoading(false);

            // STEP 2: Create Firebase Auth in background (don't wait)
            createTeacherAccount(formData.email, formData.password, {
                teacherId: formData.teacherId,
                name: formData.name,
                assignedClass: formData.assignedClass,
                subject: formData.subject,
                schoolId: schoolId
            }).then(authResult => {
                if (!authResult.success) {
                    console.warn('Firebase Auth creation failed:', authResult.error);
                } else {
                    console.log('Firebase Auth created for:', formData.email);
                }
            }).catch(err => {
                console.warn('Firebase Auth error:', err.message);
            });

            // Close modal after brief delay
            setTimeout(() => {
                setFormData({ teacherId: '', name: '', email: '', password: '', assignedClass: '', subject: '', annualSalary: '' });
                setSuccess(false);
                if (onSuccess) onSuccess(formData.teacherId);
                onClose();
            }, 1000);

        } catch (err) {
            console.error('Error adding teacher:', err);
            setError(err.message || 'An error occurred');
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    const modalOverlay = {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0, 0, 0, 0.5)',
        backdropFilter: 'blur(4px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
        padding: 20
    };

    const modalContent = {
        background: '#ffffff',
        borderRadius: 20,
        width: '100%',
        maxWidth: 480,
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        overflow: 'hidden'
    };

    const header = {
        background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
        padding: '24px 28px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
    };

    const closeBtn = {
        width: 36,
        height: 36,
        borderRadius: 10,
        background: 'rgba(255,255,255,0.2)',
        border: 'none',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        color: '#fff'
    };

    const body = {
        padding: 28
    };

    const inputGroup = {
        marginBottom: 20
    };

    const label = {
        display: 'block',
        fontSize: 13,
        fontWeight: 500,
        color: '#374151',
        marginBottom: 6
    };

    const inputWrapper = {
        position: 'relative'
    };

    const input = {
        width: '100%',
        padding: '12px 16px 12px 44px',
        borderRadius: 10,
        border: '1px solid #e5e7eb',
        fontSize: 14,
        outline: 'none',
        transition: 'all 0.2s',
        background: '#f9fafb'
    };

    const inputIcon = {
        position: 'absolute',
        left: 14,
        top: '50%',
        transform: 'translateY(-50%)',
        color: '#9ca3af',
        width: 18,
        height: 18
    };

    const submitBtn = {
        width: '100%',
        padding: '14px 24px',
        background: 'linear-gradient(135deg, #4f46e5, #6366f1)',
        color: '#fff',
        border: 'none',
        borderRadius: 12,
        fontSize: 15,
        fontWeight: 600,
        cursor: loading ? 'not-allowed' : 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        opacity: loading ? 0.7 : 1
    };

    const errorStyle = {
        background: '#fef2f2',
        border: '1px solid #fecaca',
        color: '#dc2626',
        padding: '12px 16px',
        borderRadius: 10,
        fontSize: 13,
        marginBottom: 20,
        display: 'flex',
        alignItems: 'center',
        gap: 8
    };

    const successStyle = {
        background: '#ecfdf5',
        border: '1px solid #a7f3d0',
        color: '#059669',
        padding: '12px 16px',
        borderRadius: 10,
        fontSize: 13,
        marginBottom: 20,
        display: 'flex',
        alignItems: 'center',
        gap: 8
    };

    return (
        <div style={modalOverlay} onClick={onClose}>
            <div style={modalContent} onClick={(e) => e.stopPropagation()}>
                <div style={header}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <UserPlus style={{ width: 22, height: 22, color: '#fff' }} />
                        </div>
                        <div>
                            <h2 style={{ fontSize: 18, fontWeight: 600, color: '#fff', margin: 0 }}>Add New Teacher</h2>
                            <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)', margin: 0 }}>Create a teacher account</p>
                        </div>
                    </div>
                    <button style={closeBtn} onClick={onClose}>
                        <X style={{ width: 18, height: 18 }} />
                    </button>
                </div>

                <div style={body}>
                    {error && (
                        <div style={errorStyle}>
                            <AlertCircle style={{ width: 16, height: 16 }} />
                            {error}
                        </div>
                    )}

                    {success && (
                        <div style={successStyle}>
                            <CheckCircle style={{ width: 16, height: 16 }} />
                            Teacher account created successfully!
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>
                        <div style={inputGroup}>
                            <label style={label}>Teacher ID *</label>
                            <div style={inputWrapper}>
                                <Hash style={inputIcon} />
                                <input
                                    style={input}
                                    type="text"
                                    name="teacherId"
                                    value={formData.teacherId}
                                    onChange={handleChange}
                                    placeholder="e.g., TCH-001"
                                    required
                                />
                            </div>
                        </div>

                        <div style={inputGroup}>
                            <label style={label}>Full Name *</label>
                            <div style={inputWrapper}>
                                <User style={inputIcon} />
                                <input
                                    style={input}
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Teacher's full name"
                                    required
                                />
                            </div>
                        </div>

                        <div style={inputGroup}>
                            <label style={label}>Email Address *</label>
                            <div style={inputWrapper}>
                                <Mail style={inputIcon} />
                                <input
                                    style={input}
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="teacher@school.com"
                                    required
                                />
                            </div>
                        </div>

                        <div style={inputGroup}>
                            <label style={label}>Password *</label>
                            <div style={inputWrapper}>
                                <Lock style={inputIcon} />
                                <input
                                    style={input}
                                    type="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="Minimum 6 characters"
                                    required
                                    minLength={6}
                                />
                            </div>
                            <p style={{ fontSize: 11, color: '#9ca3af', marginTop: 4 }}>
                                Share this password with the teacher for their login
                            </p>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                            <div style={inputGroup}>
                                <label style={label}>Assigned Class</label>
                                <div style={inputWrapper}>
                                    <BookOpen style={inputIcon} />
                                    <input
                                        style={input}
                                        type="text"
                                        name="assignedClass"
                                        value={formData.assignedClass}
                                        onChange={handleChange}
                                        placeholder="e.g., Class 5-A"
                                    />
                                </div>
                            </div>

                            <div style={inputGroup}>
                                <label style={label}>Subject</label>
                                <div style={inputWrapper}>
                                    <BookOpen style={inputIcon} />
                                    <input
                                        style={input}
                                        type="text"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        placeholder="e.g., Mathematics"
                                    />
                                </div>
                            </div>
                        </div>

                        <div style={inputGroup}>
                            <label style={label}>Annual Salary (₹)</label>
                            <div style={inputWrapper}>
                                <Hash style={inputIcon} />
                                <input
                                    style={input}
                                    type="number"
                                    name="annualSalary"
                                    value={formData.annualSalary}
                                    onChange={handleChange}
                                    placeholder="e.g., 500000"
                                />
                            </div>
                        </div>

                        <button type="submit" style={submitBtn} disabled={loading}>
                            {loading ? (
                                <>
                                    <Loader2 style={{ width: 18, height: 18, animation: 'spin 1s linear infinite' }} />
                                    Creating Account...
                                </>
                            ) : (
                                <>
                                    <UserPlus style={{ width: 18, height: 18 }} />
                                    Create Teacher Account
                                </>
                            )}
                        </button>
                    </form>

                    <p style={{ fontSize: 12, color: '#6b7280', textAlign: 'center', marginTop: 16 }}>
                        The teacher will use these credentials to log in to their dashboard.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default AddTeacherModal;
