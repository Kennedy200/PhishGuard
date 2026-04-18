import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    Activity, 
    ShieldCheck, 
    AlertTriangle, 
    Cpu, 
    ExternalLink, 
    Globe, 
    ChevronRight, 
    Loader2, 
    Search 
} from 'lucide-react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const StatCard = ({ title, val, icon, color }: any) => (
  <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 transition-all group">
    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-colors ${color}`}>
        {icon}
    </div>
    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{title}</p>
    <h3 className="text-3xl font-black text-slate-900 tracking-tight">{val}</h3>
  </div>
);

const Overview = () => {
  const [scans, setScans] = useState<any[]>([]);
  const [labStats, setLabStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem('token');
        const [historyRes, labRes] = await Promise.all([
            axios.get('http://localhost:8000/history', { headers: { Authorization: `Bearer ${token}` } }),
            axios.get('http://localhost:8000/lab/stats')
        ]);
        setScans(historyRes.data);
        setLabStats(labRes.data);
      } catch (err) {
        console.error("Dashboard fetch error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Real-time Dynamic Calculations
  const totalScans = scans.length;
  const threats = scans.filter(s => s.status === 'Phishing').length;
  const legitimate = scans.filter(s => s.status === 'Legitimate').length;
  
  // FIX: If user has no scans, show 0% accuracy to match the fresh UI state
  const accuracy = totalScans === 0 
    ? "0.0%" 
    : (labStats?.accuracy ? `${labStats.accuracy}%` : "0.0%");

  const recentItems = scans.slice(0, 4); 

  if (loading) return (
    <div className="flex flex-col items-center justify-center py-40 text-slate-400 gap-4">
        <Loader2 className="animate-spin text-blue-600" size={32} />
        <p className="font-black uppercase tracking-widest text-[10px]">Syncing Terminal Data...</p>
    </div>
  );

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <div className="mb-12 px-2 text-center lg:text-left">
        <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-2 uppercase">Command Center</h1>
        <p className="text-slate-500 font-medium text-lg">Real-time monitoring of phishing vectors and ML model performance.</p>
      </div>

      {/* --- STATS ROW (SYNCED TO USER PROGRESS) --- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <StatCard title="Total Scans" val={totalScans} color="bg-blue-50 text-blue-600" icon={<Activity size={24} />} />
        <StatCard title="Threats Prevented" val={threats} color="bg-red-50 text-red-600" icon={<AlertTriangle size={24} />} />
        <StatCard title="Legitimate Hits" val={legitimate} color="bg-green-50 text-green-600" icon={<ShieldCheck size={24} />} />
        <StatCard title="Model Accuracy" val={accuracy} color="bg-purple-50 text-purple-600" icon={<Cpu size={24} />} />
      </div>

      {/* --- CONDITIONAL UI: EMPTY STATE VS RECENT ACTIVITY --- */}
      {totalScans === 0 ? (
        <motion.div 
            initial={{ opacity: 0, scale: 0.98 }} 
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-[3rem] p-12 md:p-24 text-center border border-dashed border-slate-200 shadow-sm"
        >
            <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-8 text-slate-300">
                <Search size={48} />
            </div>
            <h3 className="text-2xl font-black text-slate-900 mb-3 tracking-tight">No Forensic Data to Display</h3>
            <p className="text-slate-500 font-medium max-w-md mx-auto mb-10 leading-relaxed">
                Your secure terminal is currently empty. Direct your first scan in the URL Scanner to activate real-time threat monitoring and heuristic reporting.
            </p>
            <Link to="/dashboard/scanner" className="bg-blue-600 text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-blue-700 shadow-xl shadow-blue-100 transition-all inline-flex items-center gap-3 active:scale-95">
                Go to URL Scanner <ChevronRight size={16} />
            </Link>
        </motion.div>
      ) : (
        <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
            <div className="p-6 md:p-8 border-b border-slate-50 flex flex-col sm:flex-row items-center justify-between gap-4">
                <h3 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-3">
                    <Globe size={22} className="text-blue-600" /> Recent URL Scans
                </h3>
                <Link to="/dashboard/history" className="w-full sm:w-auto bg-slate-50 hover:bg-blue-50 hover:text-blue-600 px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 transition-all flex items-center justify-center gap-2 border border-transparent hover:border-blue-100">
                    View All History <ChevronRight size={14} />
                </Link>
            </div>
            
            <div className="w-full overflow-hidden">
                {/* Desktop Table Header */}
                <div className="hidden md:grid grid-cols-4 bg-slate-50/50 text-slate-400 text-[10px] font-black uppercase tracking-widest px-8 py-4">
                    <div>Analyzed URL</div>
                    <div className="text-center">Status</div>
                    <div className="text-center">ML Confidence</div>
                    <div className="text-right">Timestamp</div>
                </div>

                <div className="divide-y divide-slate-50">
                    {recentItems.map((scan, i) => (
                        <div key={i} className="px-6 md:px-8 py-5 hover:bg-slate-50/30 transition-colors group flex flex-col md:grid md:grid-cols-4 items-start md:items-center gap-3 md:gap-0">
                            {/* URL */}
                            <div className="flex items-center gap-3 w-full min-w-0">
                                <span className="text-sm font-bold text-slate-900 truncate flex-1 block">{scan.url}</span>
                                <ExternalLink size={14} className="text-slate-300 md:opacity-0 group-hover:opacity-100 shrink-0" />
                            </div>
                            {/* Status Label */}
                            <div className="md:text-center shrink-0">
                                <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                                    scan.status === 'Phishing' ? 'bg-red-50 text-red-600 border border-red-100' : 'bg-green-50 text-green-600 border border-green-100'
                                }`}>
                                    {scan.status}
                                </span>
                            </div>
                            {/* Confidence Data */}
                            <div className="md:text-center font-bold text-slate-600 text-sm">
                                <span className="md:hidden text-slate-300 font-black mr-2 text-[10px] uppercase">Confidence:</span>
                                {scan.confidence}
                            </div>
                            {/* Scan Time */}
                            <div className="md:text-right text-slate-400 text-xs font-bold w-full">
                               {new Date(scan.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
      )}
    </motion.div>
  );
};

export default Overview;