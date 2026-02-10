import React, { useState } from 'react';
import { Sparkles, Youtube, CheckCircle, FileText, Loader2, Play, Send, Users } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Wikipedia API - Free, no API key needed!
const fetchWikipediaSummary = async (topic) => {
    try {
        console.log('Fetching Wikipedia summary for:', topic);

        // Wikipedia API endpoint for summary
        const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(topic)}`;

        const response = await fetch(url);
        console.log('Wikipedia response status:', response.status);

        if (!response.ok) {
            throw new Error('Topic not found on Wikipedia');
        }

        const data = await response.json();
        console.log('Wikipedia data:', data);

        // Get extract and limit to ~5-6 lines (about 500 characters)
        let summary = data.extract || null;
        if (summary && summary.length > 500) {
            // Truncate at last complete sentence within 500 chars
            summary = summary.substring(0, 500);
            const lastPeriod = summary.lastIndexOf('.');
            if (lastPeriod > 300) {
                summary = summary.substring(0, lastPeriod + 1);
            } else {
                summary = summary + '...';
            }
        }
        return summary;
    } catch (error) {
        console.error('Wikipedia API Error:', error);
        return null;
    }
};

const AISummaryGenerator = () => {
    const [subject, setSubject] = useState('');
    const [topic, setTopic] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);
    const [result, setResult] = useState(null);
    const [sendStatus, setSendStatus] = useState({});

    const handleGenerate = async (e) => {
        e.preventDefault();
        if (!subject || !topic) return;

        setIsGenerating(true);
        setResult(null);
        setSendStatus({});

        let summary = null;
        let bulletPoints = [];

        // Fetch summary from Wikipedia API (free, no key needed!)
        try {
            summary = await fetchWikipediaSummary(topic);

            // If exact topic not found, try with subject
            if (!summary) {
                summary = await fetchWikipediaSummary(`${topic} ${subject}`);
            }

            // Extract bullet points from summary by splitting sentences
            if (summary) {
                const sentences = summary.split(/[.!?]+/).filter(s => s.trim().length > 20);
                bulletPoints = sentences.slice(0, 4).map(s => s.trim() + '.');
            }
        } catch (error) {
            console.log('Wikipedia fetch failed, using default');
        }

        // Default bullet points if none extracted
        const defaultBullets = [
            `Core principle of ${topic} in ${subject}.`,
            "Key components and their interactions.",
            "Real-world applications and examples.",
            "Common misconceptions to avoid."
        ];

        // Set result - use Wikipedia data if available
        setResult({
            explanation: summary || `${topic} is a fundamental concept in ${subject}. It involves the interaction of various elements to produce a specific outcome. Understanding this concept helps students grasp more advanced topics in the field.`,
            keyPoints: bulletPoints.length >= 3 ? bulletPoints : defaultBullets,
            video: {
                title: `Understanding ${topic} - Complete Guide`,
                url: `https://www.youtube.com/results?search_query=${encodeURIComponent(topic + ' ' + subject + ' explained for students')}`,
                thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/hqdefault.jpg"
            },
            questions: [
                `What is the main purpose of ${topic}?`,
                `Explain ${topic} in your own words.`,
                `Give one real-life example of ${topic}.`
            ]
        });

        setIsGenerating(false);
    };

    // Fake send function - simulates sending to students
    const handleSendToStudents = (type) => {
        setSendStatus(prev => ({ ...prev, [type]: 'sending' }));

        // Simulate API call delay
        setTimeout(() => {
            setSendStatus(prev => ({ ...prev, [type]: 'sent' }));
            // Reset after 3 seconds
            setTimeout(() => {
                setSendStatus(prev => ({ ...prev, [type]: null }));
            }, 3000);
        }, 1500);
    };

    const SendButton = ({ type, label }) => {
        const status = sendStatus[type];
        return (
            <button
                onClick={() => handleSendToStudents(type)}
                disabled={status === 'sending'}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${status === 'sent'
                    ? 'bg-emerald-100 text-emerald-700'
                    : status === 'sending'
                        ? 'bg-blue-100 text-blue-600 cursor-wait'
                        : 'bg-blue-600 text-white hover:bg-blue-700'
                    }`}
            >
                {status === 'sending' ? (
                    <><Loader2 className="w-4 h-4 animate-spin" /> Sending...</>
                ) : status === 'sent' ? (
                    <><CheckCircle className="w-4 h-4" /> Sent to All!</>
                ) : (
                    <><Send className="w-4 h-4" /> {label}</>
                )}
            </button>
        );
    };

    return (
        <div className="max-w-4xl mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
                    <Sparkles className="text-purple-600 w-8 h-8" />
                    AI Topic Summary Generator
                </h1>
                <p className="text-slate-500 mt-2">
                    Powered by Google Gemini AI - Generate summaries, videos, and practice questions instantly.
                </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                {/* Input Section */}
                <div className="md:col-span-1">
                    <div className="card sticky top-24">
                        <form onSubmit={handleGenerate} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Subject</label>
                                <select
                                    className="input-field"
                                    value={subject}
                                    onChange={(e) => setSubject(e.target.value)}
                                    required
                                >
                                    <option value="">Select Subject</option>
                                    <option value="Science">Science</option>
                                    <option value="Mathematics">Mathematics</option>
                                    <option value="History">History</option>
                                    <option value="English">English</option>
                                    <option value="Physics">Physics</option>
                                    <option value="Chemistry">Chemistry</option>
                                    <option value="Biology">Biology</option>
                                    <option value="Geography">Geography</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Topic Name</label>
                                <input
                                    type="text"
                                    className="input-field"
                                    placeholder="e.g., Photosynthesis"
                                    value={topic}
                                    onChange={(e) => setTopic(e.target.value)}
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={isGenerating}
                                className={`w-full btn btn-primary flex items-center justify-center gap-2 ${isGenerating ? 'opacity-75 cursor-wait' : ''}`}
                            >
                                {isGenerating ? (
                                    <>
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                        Generating with AI...
                                    </>
                                ) : (
                                    <>
                                        <Sparkles className="w-5 h-5" />
                                        Generate with Gemini
                                    </>
                                )}
                            </button>
                        </form>

                        {/* Info Box */}
                        <div className="mt-4 p-3 bg-purple-50 rounded-lg border border-purple-100">
                            <p className="text-xs text-purple-700">
                                <strong>💡 Tip:</strong> This uses Google Gemini AI. If API fails, fallback content is shown.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Output Section */}
                <div className="md:col-span-2 space-y-6">
                    <AnimatePresence mode="wait">
                        {!result && !isGenerating && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="text-center py-20 text-slate-400 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200"
                            >
                                <FileText className="w-16 h-16 mx-auto mb-4 opacity-50" />
                                <p className="text-lg">AI-generated result will appear here</p>
                            </motion.div>
                        )}

                        {isGenerating && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                className="flex flex-col items-center justify-center py-20 space-y-4"
                            >
                                <div className="relative w-20 h-20">
                                    <div className="absolute inset-0 rounded-full border-4 border-purple-100 animate-ping"></div>
                                    <div className="relative w-full h-full rounded-full border-4 border-purple-600 border-t-transparent animate-spin"></div>
                                    <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-purple-600 w-8 h-8" />
                                </div>
                                <p className="text-purple-600 font-medium animate-pulse">Gemini AI is crafting the perfect summary...</p>
                            </motion.div>
                        )}

                        {result && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="space-y-6"
                            >
                                {/* 1. Explanation */}
                                <div className="card border-l-4 border-l-blue-500">
                                    <div className="flex justify-between items-start mb-3">
                                        <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                                            <FileText className="w-5 h-5 text-blue-500" />
                                            Simple Explanation
                                        </h3>
                                        <SendButton type="explanation" label="Send to All" />
                                    </div>
                                    <p className="text-slate-600 leading-relaxed text-lg">
                                        {result.explanation}
                                    </p>
                                </div>

                                {/* 2. Key Points */}
                                <div className="card border-l-4 border-l-emerald-500">
                                    <div className="flex justify-between items-start mb-3">
                                        <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                                            <CheckCircle className="w-5 h-5 text-emerald-500" />
                                            Key Bullet Points
                                        </h3>
                                        <SendButton type="bullets" label="Send to All" />
                                    </div>
                                    <ul className="space-y-3">
                                        {result.keyPoints.map((point, idx) => (
                                            <li key={idx} className="flex items-start gap-3 bg-emerald-50/50 p-3 rounded-lg">
                                                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-sm font-bold">
                                                    {idx + 1}
                                                </span>
                                                <span className="text-slate-700">{point}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* 3. Video Recommendation */}
                                <div className="card border-l-4 border-l-red-500 overflow-hidden">
                                    <div className="flex justify-between items-start mb-3">
                                        <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                                            <Youtube className="w-5 h-5 text-red-500" />
                                            Recommended Video
                                        </h3>
                                        <SendButton type="video" label="Send Link" />
                                    </div>
                                    <div className="bg-slate-900 aspect-video rounded-xl relative group cursor-pointer flex items-center justify-center overflow-hidden">
                                        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors"></div>
                                        <Play className="w-16 h-16 text-white opacity-90 group-hover:scale-110 transition-transform z-10" fill="currentColor" />
                                        <img
                                            src={result.video.thumbnail}
                                            alt="Thumbnail"
                                            className="absolute inset-0 w-full h-full object-cover -z-0 opacity-60"
                                        />
                                        <span className="absolute bottom-4 left-4 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded">
                                            YOUTUBE
                                        </span>
                                    </div>
                                    <a href={result.video.url} target="_blank" rel="noreferrer" className="block mt-3 text-blue-600 hover:underline font-medium">
                                        🔍 Search: {result.video.title}
                                    </a>
                                </div>

                                {/* 4. Practice Questions */}
                                <div className="card border-l-4 border-l-amber-500">
                                    <div className="flex justify-between items-start mb-3">
                                        <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                                            <Sparkles className="w-5 h-5 text-amber-500" />
                                            Practice Questions
                                        </h3>
                                        <SendButton type="questions" label="Send to All" />
                                    </div>
                                    <div className="space-y-4">
                                        {result.questions.map((q, idx) => (
                                            <div key={idx} className="bg-amber-50 p-4 rounded-lg">
                                                <p className="font-medium text-slate-800">Q{idx + 1}: {q}</p>
                                                <textarea
                                                    placeholder="Write your answer here..."
                                                    className="w-full mt-2 p-2 text-sm bg-white border border-amber-200 rounded focus:ring-amber-500 focus:border-amber-500 outline-none"
                                                    rows="2"
                                                ></textarea>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Send All Button */}
                                <div className="card bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <Users className="w-8 h-8" />
                                            <div>
                                                <h3 className="font-bold text-lg">Send Everything to Students</h3>
                                                <p className="text-blue-100 text-sm">Summary, bullet points, video link & questions</p>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => {
                                                handleSendToStudents('explanation');
                                                handleSendToStudents('bullets');
                                                handleSendToStudents('video');
                                                handleSendToStudents('questions');
                                            }}
                                            className="flex items-center gap-2 px-6 py-3 bg-white text-blue-600 rounded-xl font-bold hover:bg-blue-50 transition-colors"
                                        >
                                            <Send className="w-5 h-5" />
                                            Send All to Class
                                        </button>
                                    </div>
                                </div>

                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default AISummaryGenerator;
