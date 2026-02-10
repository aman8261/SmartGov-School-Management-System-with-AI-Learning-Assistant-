import React, { useState } from 'react';
import { FileText, Plus, Clock, CheckCircle, XCircle, Calendar, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const RequestSection = () => {
    const [activeTab, setActiveTab] = useState('list'); // list | new
    const [requests, setRequests] = useState([
        { id: 1, type: 'Leave Application', title: 'Sick Leave for 2 days', date: '2024-02-05', status: 'Approved', comments: 'Get well soon!' },
        { id: 2, type: 'Bonafide Certificate', title: 'For Scholarship', date: '2024-02-01', status: 'Pending', comments: '-' },
        { id: 3, type: 'Leave Application', title: 'Family Function', date: '2024-01-20', status: 'Rejected', comments: 'Exam week.' },
    ]);

    const [formData, setFormData] = useState({
        type: 'Leave Application',
        title: '',
        description: '',
        startDate: '',
        endDate: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        const newRequest = {
            id: requests.length + 1,
            type: formData.type,
            title: formData.title,
            date: new Date().toISOString().split('T')[0],
            status: 'Pending',
            comments: '-'
        };
        setRequests([newRequest, ...requests]);
        setActiveTab('list');
        setFormData({ type: 'Leave Application', title: '', description: '', startDate: '', endDate: '' });
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'Approved': return 'bg-emerald-50 text-emerald-600 border-emerald-100';
            case 'Rejected': return 'bg-red-50 text-red-600 border-red-100';
            default: return 'bg-amber-50 text-amber-600 border-amber-100';
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'Approved': return <CheckCircle className="w-4 h-4" />;
            case 'Rejected': return <XCircle className="w-4 h-4" />;
            default: return <Clock className="w-4 h-4" />;
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-xl font-bold text-slate-800">Requests to Principal</h2>
                    <p className="text-sm text-slate-500">Submit leave applications and document requests.</p>
                </div>
                <button
                    onClick={() => setActiveTab(activeTab === 'list' ? 'new' : 'list')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${activeTab === 'list'
                        ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-500/20'
                        : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                        }`}
                >
                    {activeTab === 'list' ? (
                        <>
                            <Plus className="w-4 h-4" />
                            New Request
                        </>
                    ) : (
                        'Cancel'
                    )}
                </button>
            </div>

            <AnimatePresence mode="wait">
                {activeTab === 'new' ? (
                    <motion.div
                        key="new-form"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 max-w-2xl mx-auto"
                    >
                        <h3 className="font-semibold text-slate-800 mb-6 flex items-center gap-2">
                            <Send className="w-4 h-4 text-indigo-500" />
                            Submit New Request
                        </h3>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Request Type</label>
                                    <select
                                        value={formData.type}
                                        onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                                        className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all bg-slate-50/50"
                                    >
                                        <option>Leave Application</option>
                                        <option>Bonafide Certificate</option>
                                        <option>Transfer Certificate</option>
                                        <option>Complaint / Suggestion</option>
                                        <option>Other</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Title / Subject</label>
                                    <input
                                        type="text"
                                        value={formData.title}
                                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                        className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                                        placeholder="e.g. Sick Leave"
                                        required
                                    />
                                </div>
                            </div>

                            {formData.type === 'Leave Application' && (
                                <div className="grid md:grid-cols-2 gap-4 bg-indigo-50/50 p-4 rounded-xl border border-indigo-100">
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-1">Start Date</label>
                                        <input
                                            type="date"
                                            value={formData.startDate}
                                            onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                                            className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-1">End Date</label>
                                        <input
                                            type="date"
                                            value={formData.endDate}
                                            onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                                            className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                                            required
                                        />
                                    </div>
                                </div>
                            )}

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Description / Reason</label>
                                <textarea
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all resize-none h-32"
                                    placeholder="Please provide details about your request..."
                                    required
                                />
                            </div>

                            <div className="pt-4 flex justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={() => setActiveTab('list')}
                                    className="px-6 py-2.5 rounded-lg font-medium text-slate-600 hover:text-slate-800 hover:bg-slate-50 border border-transparent transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-6 py-2.5 rounded-lg font-medium bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-500/20 transition-all"
                                >
                                    Submit Request
                                </button>
                            </div>
                        </form>
                    </motion.div>
                ) : (
                    <motion.div
                        key="list"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="grid gap-4"
                    >
                        {requests.map((req) => (
                            <div key={req.id} className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                                <div className="flex justify-between items-start mb-3">
                                    <div className="flex items-center gap-3">
                                        <div className={`p-2.5 rounded-lg ${getStatusColor(req.status)} bg-opacity-10`}>
                                            <FileText className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-slate-800">{req.title}</h4>
                                            <p className="text-xs text-slate-500">{req.type} • Requested on {req.date}</p>
                                        </div>
                                    </div>
                                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(req.status)}`}>
                                        {getStatusIcon(req.status)}
                                        {req.status}
                                    </span>
                                </div>
                                {req.comments && req.comments !== '-' && (
                                    <div className="bg-slate-50 p-3 rounded-lg text-sm text-slate-600 border border-slate-100 mt-2">
                                        <span className="font-semibold text-slate-700">Principal's Remark:</span> {req.comments}
                                    </div>
                                )}
                            </div>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default RequestSection;
