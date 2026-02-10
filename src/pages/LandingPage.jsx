import React from 'react';
import { useNavigate } from 'react-router-dom';
import { School, ArrowRight, Users, GraduationCap } from 'lucide-react';
import { motion } from 'framer-motion';

const LandingPage = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex flex-col">
            <nav className="p-6">
                <div className="container mx-auto flex justify-between items-center">
                    <div className="flex items-center gap-2 text-primary font-bold text-xl">
                        <School className="w-8 h-8" />
                        <span>SmartGov+</span>
                    </div>
                    <button onClick={() => navigate('/school/login')} className="px-4 py-2 bg-white text-slate-700 text-sm font-medium rounded-lg border border-slate-200 hover:bg-slate-50 hover:text-slate-900 transition-colors shadow-sm">School Admin Login</button>
                </div>
            </nav>

            <main className="flex-1 container mx-auto flex flex-col items-center justify-center px-4 py-12 text-center">
                <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
                    <div className="inline-block px-12 py-1 bg-white rounded-full border border-blue-100 text-primary text-sm font-medium shadow-sm mb-4">
                        ✨ Empowering Government Schools
                    </div>

                    <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-slate-900">
                        Smart Management for <br />
                        <span className="text-primary bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
                            Future Generations
                        </span>
                    </h1>

                    <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
                        A comprehensive platform connecting Teachers, Students, and Parents.
                        Experience the power of AI-assisted learning and seamless school management.
                    </p>

                    {/* Role Cards */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.4 }}
                        className="grid md:grid-cols-2 gap-6 mt-16 text-left max-w-3xl mx-auto"
                    >
                        <RoleCard
                            icon={Users}
                            role="Teacher"
                            description="Manage attendance, generate AI summaries, and track student progress effortlessly."
                            onClick={() => navigate('/teacher/login')}
                            variant="teacher"
                            delay={0.5}
                        />
                        <RoleCard
                            icon={GraduationCap}
                            role="Student"
                            description="Access topic summaries, ask doubts to AI, and view your academic results."
                            onClick={() => navigate('/student/login')}
                            variant="student"
                            delay={0.6}
                        />
                    </motion.div>
                </div>
            </main>

            <footer className="py-6 text-center text-slate-500 text-sm">
                © 2024 SmartGov+. Designed for Excellence in Education.
            </footer>
        </div>
    );
};

const RoleCard = ({ icon: Icon, role, description, onClick, variant, delay }) => {
    const variants = {
        teacher: { bg: 'bg-blue-50', text: 'text-blue-600', border: 'border-blue-100' },
        student: { bg: 'bg-emerald-50', text: 'text-emerald-600', border: 'border-emerald-100' },
    };

    // Fallback if variant is not found, or maintain backward compatibility if color is passed (though we are replacing usage)
    const theme = variants[variant] || variants.teacher;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: delay }}
            onClick={onClick}
            className={`bg-white rounded-2xl shadow-lg border ${theme.border || 'border-slate-100'} hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer group card-padding relative overflow-hidden`}
            style={{ padding: '40px' }}
        >
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${theme.bg} ${theme.text} group-hover:scale-110 transition-transform`}>
                <Icon className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2 flex items-center justify-between">
                {role}
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-primary transition-colors" />
            </h3>
            <p className="text-slate-500 leading-relaxed">
                {description}
            </p>
        </motion.div>
    );
};

export default LandingPage;
