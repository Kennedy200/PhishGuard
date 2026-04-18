import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    BarChart, 
    Bar, 
    XAxis, 
    YAxis, 
    CartesianGrid, 
    Tooltip, 
    ResponsiveContainer, 
    Cell 
} from 'recharts';
import { Beaker, Zap, Info, Loader2, Search, ChevronRight, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Lab = () => {
  const [stats, setStats] = useState<any>(null);
  const [userScans, setUserScans] = useState<any[]>([]);
  const [sandboxFeats, setSandboxFeats] = useState(new Array(16).fill(0));
  const [sandboxRisk, setSandboxRisk] = useState(0);
  const [isCalculating, setIsCalculating] = useState(false);
  const [loading, setLoading] = useState(true);

  const CHART_COLORS = ['#2563eb', '#7c3aed', '#db2777', '#059669'];

  useEffect(() => {
    const fetchData = async () => {
        try {
            const token = localStorage.getItem('token');
            const [statsRes, historyRes] = await Promise.all([
                axios.get('http://localhost:8000/lab/stats'),
                axios.get('http://localhost:8000/history', {
                    headers: { Authorization: `Bearer ${token}` }
                })
            ]);
            setStats(statsRes.data);
            setUserScans(historyRes.data);
        } catch (err) {
            console.error("Lab data fetch failed", err);
        } finally {
            setLoading(false);
        }
    };
    fetchData();
  }, []);

  const handleToggle = async (index: number) => {
    const newFeats = [...sandboxFeats];
    newFeats[index] = newFeats[index] === 0 ? 1 : 0;
    setSandboxFeats(newFeats);
    
    setIsCalculating(true);
    try {
        const res = await axios.post('http://localhost:8000/lab/sandbox', newFeats);
        setSandboxRisk(res.data.risk);
    } catch (err) {
        console.error("Sandbox error", err);
    } finally {
        setIsCalculating(false);
    }
  };

  if (loading) return (
    <div className="flex flex-col items-center justify-center py-40 text-slate-400 gap-4">
        <Loader2 className="animate-spin text-blue-600" size={32} />
        <p className="font-black uppercase tracking-widest text-[10px]">Initialising Research Environment...</p>
    </div>
  );

  const metricData = stats ? [
    { name: 'Accuracy', val: stats.accuracy },
    { name: 'Precision', val: stats.precision },
    { name: 'Recall', val: stats.recall },
    { name: 'F1 Score', val: stats.f1_score },
  ] : [];

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="pb-20 space-y-8">
      
      {/* --- HEADER --- */}
      <div className="mb-10 px-2">
        <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-2 uppercase">SECURITY LAB</h1>
        <p className="text-slate-500 font-medium text-lg">Empirical performance metrics and adversarial testing environment.</p>
      </div>

      {userScans.length === 0 ? (
        /* --- EMPTY STATE FOR NEW USERS --- */
        <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-[3rem] p-16 md:p-24 text-center border border-dashed border-slate-200 shadow-sm"
        >
            <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-8 text-blue-600">
                <Beaker size={48} />
            </div>
            <h3 className="text-2xl font-black text-slate-900 mb-3 tracking-tight">Telemetry Data Offline</h3>
            <p className="text-slate-500 font-medium max-w-md mx-auto mb-10 leading-relaxed">
                Analytical charts and performance benchmarks are unavailable for new accounts. Perform your first URL analysis to generate live heuristic telemetry.
            </p>
            <Link to="/dashboard/scanner" className="bg-blue-600 text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-blue-700 shadow-xl shadow-blue-100 transition-all inline-flex items-center gap-3">
                Go to URL Scanner <ChevronRight size={16} />
            </Link>
        </motion.div>
      ) : (
        /* --- ACTIVE LAB VIEW --- */
        <>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* 1. Model Performance */}
                <div className="bg-white p-8 md:p-10 rounded-[2.5rem] border border-slate-100 shadow-sm">
                    <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-10 flex items-center gap-2">
                        <Zap size={16} className="text-blue-600" /> Model Performance (%)
                    </h3>
                    <div className="h-72 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={metricData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 900, fill: '#64748b'}} dy={10} />
                                <YAxis hide domain={[0, 100]} />
                                <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{borderRadius: '20px', border: 'none', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)'}} />
                                <Bar dataKey="val" radius={[12, 12, 12, 12]} barSize={50}>
                                    {metricData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* 2. Feature Importance */}
                <div className="bg-white p-8 md:p-10 rounded-[2.5rem] border border-slate-100 shadow-sm text-slate-900">
                    <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-10 flex items-center gap-2">
                        <Info size={16} className="text-blue-600" /> AI Decision Drivers
                    </h3>
                    <div className="space-y-6">
                        {stats?.feature_importance?.slice(0, 5).map((f: any, i: number) => (
                            <div key={i}>
                                <div className="flex justify-between text-[10px] font-black uppercase mb-2">
                                    <span className="text-slate-700">{f.name.replace('_', ' ')}</span>
                                    <span className="text-blue-600 font-black">{f.value}% Influence</span>
                                </div>
                                <div className="h-3 w-full bg-slate-50 rounded-full overflow-hidden border border-slate-100">
                                    <motion.div initial={{ width: 0 }} animate={{ width: `${f.value}%` }} className="h-full bg-gradient-to-r from-blue-500 to-blue-600" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* 3. Adversarial Sandbox */}
            <div className="bg-slate-900 rounded-[3rem] p-8 md:p-16 text-white relative overflow-hidden shadow-2xl">
                <div className="absolute top-[-10%] right-[-10%] p-10 opacity-5 pointer-events-none text-white"><Beaker size={400} /></div>
                <div className="relative z-10">
                    <div className="mb-12">
                        <h2 className="text-3xl md:text-4xl font-black mb-3 tracking-tight">Adversarial Sandbox</h2>
                        <p className="text-slate-400 font-medium max-w-lg text-sm md:text-base">Manually toggle malicious feature bits to observe how the neural engine reacts in real-time.</p>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 items-center">
                        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                            {["Use IP Address", "Contains @ Symbol", "Abnormal Length", "Redirect (//)", "HTTPS Enabled", "URL Shortener", "Prefix-Suffix (-)"].map((label, i) => (
                                <button key={i} onClick={() => handleToggle(i)} className={`p-5 rounded-2xl border-2 transition-all text-[11px] font-black uppercase tracking-widest flex items-center justify-between group active:scale-95 ${sandboxFeats[i] === 1 ? 'border-blue-500 bg-blue-600 text-white shadow-[0_0_20px_rgba(37,99,235,0.4)]' : 'border-slate-800 bg-slate-800/40 text-slate-500 hover:border-slate-700'}`}>
                                    {label}
                                    <div className={`w-2 h-2 rounded-full ${sandboxFeats[i] === 1 ? 'bg-white animate-pulse' : 'bg-slate-700'}`} />
                                </button>
                            ))}
                            <div className="p-5 rounded-2xl border-2 border-dashed border-slate-800 flex items-center justify-center text-[10px] font-black text-slate-600 uppercase tracking-widest italic">
                                + 9 Model Parameters
                            </div>
                        </div>
                        <div className="text-center p-12 bg-white/5 rounded-[3rem] border border-white/10 backdrop-blur-md">
                            <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em] mb-6">Threat Probability</p>
                            <div className="relative inline-block">
                                <div className="text-7xl md:text-8xl font-black text-white mb-2 tracking-tighter tabular-nums">{isCalculating ? "--" : sandboxRisk}%</div>
                                {isCalculating && <div className="absolute inset-0 flex items-center justify-center"><Loader2 className="animate-spin text-blue-500" size={48} /></div>}
                            </div>
                            <div className={`mt-4 text-[10px] font-black uppercase px-6 py-2 rounded-full inline-block tracking-widest shadow-lg ${sandboxRisk > 50 ? 'bg-red-500 text-white shadow-red-900/40' : 'bg-green-500 text-white shadow-green-900/40'}`}>
                                {sandboxRisk > 50 ? 'PHISHING FLAG' : 'SYSTEM SAFE'}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
      )}
    </motion.div>
  );
};

export default Lab;