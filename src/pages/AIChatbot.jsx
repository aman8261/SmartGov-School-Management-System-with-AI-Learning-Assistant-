import React, { useState, useRef, useEffect } from 'react';
import { Send, User, Bot, HelpCircle, GraduationCap, Calendar, Clock, Smile } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AIChatbot = () => {
    const [messages, setMessages] = useState([
        { id: 1, type: 'bot', text: 'Hello! I am your AI School Assistant. How can I help you today?' }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [userRole, setUserRole] = useState('student'); // student | parent
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    const handleSend = (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMsg = { id: Date.now(), type: 'user', text: input };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsTyping(true);

        // Simulate functionality based on input pattern
        setTimeout(() => {
            let responseText = "I'm not sure about that yet. Try asking about exams or attendance!";

            const lowerInput = input.toLowerCase();

            if (lowerInput.includes('attendance')) {
                responseText = userRole === 'student'
                    ? "Your attendance is 92%. You have been present for 45/49 days."
                    : "Your child's attendance is 92%. They missed school on 3rd Feb due to 'Sick Leave'.";
            } else if (lowerInput.includes('exam') || lowerInput.includes('date')) {
                responseText = "The next Science Unit Test is scheduled for next Monday, 12th Feb.";
            } else if (lowerInput.includes('homework') || lowerInput.includes('doubt')) {
                responseText = "For Science Photosynthesis, please complete Q1-Q5 from page 42. Do you need help with any specific question?";
            } else if (lowerInput.includes('hello') || lowerInput.includes('hi')) {
                responseText = `Hello! asking as a ${userRole}, how can I assist you?`;
            }

            setMessages(prev => [...prev, { id: Date.now() + 1, type: 'bot', text: responseText }]);
            setIsTyping(false);
        }, 1500);
    };

    const quickQuestions = userRole === 'student' ? [
        "When is my next exam?",
        "Explain Photosynthesis",
        "Show my attendance",
        "I have a doubt in Math"
    ] : [
        "Show my child's attendance",
        "Any homework pending?",
        "Upcoming holidays?",
        "Fee status"
    ];

    return (
        <div className="max-w-4xl mx-auto h-[calc(100vh-8rem)] flex flex-col">
            <div className="mb-6 flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
                        <Bot className="text-indigo-600 w-8 h-8" />
                        AI Assistant
                    </h1>
                    <p className="text-slate-500 mt-1">Ask me anything about your academics or school activities.</p>
                </div>

                {/* Role Toggle for Demo */}
                <div className="flex bg-white p-1 rounded-lg border border-slate-200 shadow-sm">
                    <button
                        onClick={() => setUserRole('student')}
                        className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${userRole === 'student' ? 'bg-indigo-50 text-indigo-700' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                        <GraduationCap className="w-4 h-4" />
                        Student View
                    </button>
                    <button
                        onClick={() => setUserRole('parent')}
                        className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${userRole === 'parent' ? 'bg-indigo-50 text-indigo-700' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                        <User className="w-4 h-4" />
                        Parent View
                    </button>
                </div>
            </div>

            <div className="flex-1 bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden flex flex-col">
                {/* Chat Area */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/50">
                    {messages.map((msg) => (
                        <motion.div
                            key={msg.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`flex gap-4 ${msg.type === 'user' ? 'flex-row-reverse' : ''}`}
                        >
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${msg.type === 'user' ? 'bg-indigo-600 text-white' : 'bg-emerald-600 text-white'}`}>
                                {msg.type === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
                            </div>
                            <div className={`max-w-[80%] p-4 rounded-2xl shadow-sm text-sm leading-relaxed ${msg.type === 'user'
                                    ? 'bg-indigo-600 text-white rounded-tr-none'
                                    : 'bg-white border border-slate-200 text-slate-700 rounded-tl-none'
                                }`}>
                                {msg.text}
                            </div>
                        </motion.div>
                    ))}

                    {isTyping && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex gap-4"
                        >
                            <div className="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center flex-shrink-0">
                                <Bot className="w-5 h-5" />
                            </div>
                            <div className="bg-white border border-slate-200 p-4 rounded-2xl rounded-tl-none flex items-center gap-2">
                                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                            </div>
                        </motion.div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <div className="p-4 bg-white border-t border-slate-100">
                    {/* Quick Suggestions */}
                    <div className="flex flex-wrap gap-2 mb-4">
                        {quickQuestions.map((q, idx) => (
                            <button
                                key={idx}
                                onClick={() => setInput(q)}
                                className="text-xs bg-slate-100 hover:bg-indigo-50 hover:text-indigo-700 text-slate-600 px-3 py-1.5 rounded-full transition-colors border border-slate-200"
                            >
                                {q}
                            </button>
                        ))}
                    </div>

                    <form onSubmit={handleSend} className="flex gap-3 relative">
                        <input
                            type="text"
                            className="flex-1 bg-slate-100 border-0 rounded-xl px-4 py-3 text-slate-700 focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all pl-10"
                            placeholder="Type your message..."
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                        />
                        <Smile className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />

                        <button
                            type="submit"
                            className="btn btn-primary bg-indigo-600 hover:bg-indigo-700 transition-transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                            disabled={!input.trim() || isTyping}
                        >
                            <Send className="w-5 h-5" />
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AIChatbot;
