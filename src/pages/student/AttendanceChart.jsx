import React, { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const initialData = [
    { month: 'Jul', percentage: 88 },
    { month: 'Aug', percentage: 92 },
    { month: 'Sep', percentage: 85 },
    { month: 'Oct', percentage: 90 },
    { month: 'Nov', percentage: 94 },
    { month: 'Dec', percentage: 91 },
    { month: 'Jan', percentage: 92 },
];

const AttendanceChart = () => {
    const [data, setData] = useState(initialData);
    const [isLive, setIsLive] = useState(true);

    useEffect(() => {
        if (!isLive) return;
        const interval = setInterval(() => {
            setData(prev => prev.map(item => ({
                ...item,
                percentage: Math.max(70, Math.min(100, item.percentage + (Math.random() > 0.5 ? 1 : -1) * Math.floor(Math.random() * 3)))
            })));
        }, 3000);
        return () => clearInterval(interval);
    }, [isLive]);

    return (
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl border border-white/60 shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h3 className="font-semibold text-slate-800">Attendance Tracker</h3>
                    <p className="text-xs text-slate-400 mt-0.5">Monthly attendance overview</p>
                </div>
                <button
                    onClick={() => setIsLive(!isLive)}
                    className={`flex items-center gap-2 text-xs font-medium px-3 py-1.5 rounded-full transition-colors ${isLive ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-500'
                        }`}
                >
                    <span className={`w-2 h-2 rounded-full ${isLive ? 'bg-emerald-500 animate-pulse' : 'bg-slate-400'}`} />
                    {isLive ? 'Live' : 'Paused'}
                </button>
            </div>
            <ResponsiveContainer width="100%" height={220}>
                <AreaChart data={data}>
                    <defs>
                        <linearGradient id="attendanceGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#6366f1" stopOpacity={0.3} />
                            <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                    <YAxis domain={[60, 100]} axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} tickFormatter={(v) => `${v}%`} />
                    <Tooltip
                        contentStyle={{ backgroundColor: '#0f172a', border: 'none', borderRadius: '12px', color: '#fff', fontSize: '12px' }}
                        labelStyle={{ color: '#94a3b8' }}
                        formatter={(value) => [`${value}%`, 'Attendance']}
                    />
                    <Area type="monotone" dataKey="percentage" stroke="#6366f1" strokeWidth={2.5} fill="url(#attendanceGradient)" dot={{ r: 4, fill: '#6366f1', stroke: '#fff', strokeWidth: 2 }} activeDot={{ r: 6, fill: '#6366f1', stroke: '#fff', strokeWidth: 2 }} />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
};

export default AttendanceChart;
