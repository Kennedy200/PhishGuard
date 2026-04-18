import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Shield, Trash2, Mail, Fingerprint, LogOut, ChevronRight, AlertTriangle, CheckCircle2 } from 'lucide-react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Notification } from '../UI/Notification';

const Settings = () => {
  const [user, setUser] = useState<any>(null);
  const [toast, setToast] = useState<{message: string, type: 'success' | 'error'} | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('http://localhost:8000/users/me', {
            headers: { Authorization: `Bearer ${token}` }
        });
        setUser(res.data);
      } catch (err) { console.error(err); }
    };
    fetchUser();
  }, []);

  const handleClearHistory = async () => {
    if (!window.confirm("Are you sure? This will permanently delete all scan records.")) return;
    try {
        const token = localStorage.getItem('token');
        await axios.delete('http://localhost:8000/history/clear', {
            headers: { Authorization: `Bearer ${token}` }
        });
        setToast({ message: "History cleared successfully", type: 'success' });
    } catch (err) {
        setToast({ message: "Failed to clear history", type: 'error' });
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="pb-20 max-w-4xl mx-auto px-4">
      <AnimatePresence>
        {toast && <Notification message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      </AnimatePresence>

      <div className="mb-12">
        <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-2 uppercase text-center lg:text-left">Account Settings</h1>
        <p className="text-slate-500 font-medium text-center lg:text-left">Manage your security profile and historical data.</p>
      </div>

      <div className="space-y-6">
        
        {/* --- PROFILE CARD --- */}
        <div className="bg-white p-8 md:p-10 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col md:flex-row items-center gap-8">
            <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 font-black text-3xl shadow-inner border-2 border-white">
                {user?.name?.charAt(0) || "U"}
            </div>
            <div className="flex-1 text-center md:text-left">
                <h3 className="text-2xl font-black text-slate-900 mb-1">{user?.name || "Loading..."}</h3>
                <p className="text-slate-500 font-bold flex items-center justify-center md:justify-start gap-2 mb-4">
                    <Mail size={16} /> {user?.email}
                </p>
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-green-50 text-green-600 text-[10px] font-black uppercase tracking-widest border border-green-100">
                   <Shield size={12} /> Verified Researcher
                </div>
            </div>
            <button className="px-6 py-3 bg-slate-50 hover:bg-slate-100 rounded-xl text-xs font-black uppercase tracking-widest text-slate-900 transition-all">
                Edit Profile
            </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* --- SECURITY PREFERENCES --- */}
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
                <h4 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-8 flex items-center gap-2">
                    <Fingerprint size={16} className="text-blue-600" /> Global Security
                </h4>
                <div className="space-y-4">
                    {[
                        { label: 'Multi-Model Inference', status: 'Enabled' },
                        { label: 'Real-time XAI', status: 'Enabled' },
                        { label: 'Two-Factor Auth', status: 'Disabled' },
                    ].map((item, i) => (
                        <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                            <span className="text-sm font-bold text-slate-700">{item.label}</span>
                            <span className={`text-[9px] font-black uppercase px-3 py-1 rounded-full ${item.status === 'Enabled' ? 'bg-blue-100 text-blue-600' : 'bg-slate-200 text-slate-400'}`}>
                                {item.status}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            {/* --- DATA MANAGEMENT --- */}
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col justify-between">
                <div>
                    <h4 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-8 flex items-center gap-2">
                        <Trash2 size={16} className="text-red-500" /> Data Management
                    </h4>
                    <p className="text-sm text-slate-500 font-medium mb-6">Permanently remove your scan history from the PhishGuard secure database.</p>
                </div>
                <button 
                    onClick={handleClearHistory}
                    className="w-full py-4 bg-red-50 hover:bg-red-500 hover:text-white text-red-600 rounded-2xl font-black uppercase tracking-widest text-[10px] transition-all flex items-center justify-center gap-2 border border-red-100"
                >
                    Clear All History
                </button>
            </div>
        </div>

        {/* --- LOGOUT BUTTON --- */}
        <button 
            onClick={handleLogout}
            className="w-full p-8 bg-slate-900 hover:bg-red-600 text-white rounded-[2.5rem] flex items-center justify-between transition-all group"
        >
            <div className="flex items-center gap-4 text-left">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
                    <LogOut size={24} />
                </div>
                <div>
                    <p className="text-lg font-black tracking-tight">Sign Out</p>
                    <p className="text-white/40 text-xs font-medium uppercase tracking-widest group-hover:text-white/60">End secure session</p>
                </div>
            </div>
            <ChevronRight className="text-white/20 group-hover:translate-x-2 transition-transform" />
        </button>

      </div>
    </motion.div>
  );
};

export default Settings;