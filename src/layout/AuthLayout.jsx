import React from 'react';
import { School, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const AuthLayout = ({ children, title, subtitle, color = 'blue' }) => {
    const colorVariants = {
        blue: 'from-blue-500 to-blue-900',
        indigo: 'from-indigo-500 to-indigo-900',
        emerald: 'from-emerald-500 to-emerald-900',
    };

    const gradientClass = colorVariants[color] || colorVariants.blue;

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
            <Link to="/" className="absolute top-6 left-6 flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors">
                <ArrowLeft className="w-4 h-4" />
                Back to Home
            </Link>

            <div className="w-full max-w-4xl bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row">
                {/* Brand Side */}
                <div className={`md:w-1/2 bg-gradient-to-br ${gradientClass} p-12 text-white flex flex-col justify-between relative overflow-hidden`}>
                    <div className="relative z-10">
                        <div className="flex items-center gap-3 mb-8">
                            <School className="w-10 h-10" />
                            <span className="text-2xl font-bold">SmartGov+</span>
                        </div>
                        <h2 className="text-3xl font-bold mb-4">{title}</h2>
                        <p className="opacity-90 leading-relaxed text-lg">{subtitle}</p>
                    </div>

                    <div className="relative z-10 mt-12 text-sm opacity-75">
                        Government School Management System <br /> v1.0.0
                    </div>

                    {/* Decor */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-black opacity-10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
                </div>

                {/* Form Side */}
                <div className="md:w-1/2 flex flex-col justify-center bg-white" style={{ padding: '48px' }}>
                    {children}
                </div>
            </div>
        </div>
    );
};

export default AuthLayout;
