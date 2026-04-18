import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    History as HistoryIcon, 
    Globe, 
    Calendar, 
    Clock, 
    ExternalLink, 
    Search, 
    ShieldAlert, 
    ShieldCheck, 
    ChevronRight,
    Activity,
    Trash2
} from 'lucide-react';
import axios from 'axios';

const History = () => {
  const [scans, setScans] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get('http://localhost:8000/history', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setScans(response.data);
      } catch (err) {
        console.error("Failed to load history");
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  const filteredScans = scans.filter(s => s.url.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }} 
        className="pb-20 px-2 sm:px-0"
    >
      
      {/* --- HEADER SECTION --- */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
        <div>
          <h1 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight mb-2 uppercase">Scan Archives</h1>
          <p className="text-slate-500 font-medium text-sm md:text-base">Review forensics and historical analysis data.</p>
        </div>
        
        {/* Search Bar */}
        <div className="relative w-full lg:w-80 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={18} />
            <input 
                type="text" 
                placeholder="Filter by URL..." 
                className="w-full pl-12 pr-6 py-4 bg-white border border-slate-200 rounded-[1.25rem] outline-none font-bold text-sm focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all shadow-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
        </div>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-40 text-slate-400 gap-4">
            <div className="w-12 h-12 border-4 border-slate-100 border-t-blue-600 rounded-full animate-spin" />
            <p className="font-black uppercase tracking-widest text-[10px]">Accessing Secure Vault...</p>
        </div>
      ) : scans.length === 0 ? (
        <div className="bg-white rounded-[3rem] p-16 md:p-24 text-center border border-dashed border-slate-200">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-300">
                <HistoryIcon size={40} />
            </div>
            <h3 className="text-xl font-black text-slate-900 mb-2 tracking-tight">No scan history</h3>
            <p className="text-slate-500 font-medium max-w-xs mx-auto">Scanned URLs will appear here automatically.</p>
        </div>
      ) : (
        <div className="space-y-6">
            {/* Desktop Header (Visible only on LG screens) */}
            <div className="hidden lg:grid grid-cols-6 px-10 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">
                <div className="col-span-2">Target Domain</div>
                <div className="text-center">ML Status</div>
                <div className="text-center">Confidence</div>
                <div className="text-center">Threat Index</div>
                <div className="text-right">Scan Time</div>
            </div>

            {/* --- LIST OF CARDS --- */}
            <div className="space-y-4">
                {filteredScans.map((scan) => (
                    <motion.div 
                        key={scan.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="bg-white p-5 md:p-8 rounded-[2rem] md:rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-blue-900/5 transition-all duration-300"
                    >
                        <div className="flex flex-col lg:grid lg:grid-cols-6 lg:items-center gap-6">
                            
                            {/* 1. URL Section (Primary Info) */}
                            <div className="lg:col-span-2 flex items-start gap-4 min-w-0">
                                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-sm ${
                                    scan.status === 'Phishing' ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'
                                }`}>
                                    <Globe size={22} />
                                </div>
                                <div className="min-w-0 flex-1">
                                    <p className="font-black text-slate-900 truncate text-base md:text-lg mb-1 leading-tight">{scan.url}</p>
                                    <div className="flex items-center gap-2">
                                        <Activity size={12} className="text-blue-600" />
                                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{scan.model_used}</span>
                                    </div>
                                </div>
                            </div>

                            {/* 2. Mobile Grid / Desktop Alignment */}
                            <div className="grid grid-cols-2 md:grid-cols-4 lg:contents gap-4 pt-4 lg:pt-0 border-t border-slate-50 lg:border-0">
                                
                                {/* Status */}
                                <div className="flex flex-col lg:items-center justify-center order-1">
                                    <span className="lg:hidden text-[9px] font-black text-slate-300 uppercase tracking-widest mb-1">Result</span>
                                    <span className={`w-fit px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                                        scan.status === 'Phishing' ? 'bg-red-600 text-white shadow-lg shadow-red-200' : 'bg-green-600 text-white shadow-lg shadow-green-200'
                                    }`}>
                                        {scan.status}
                                    </span>
                                </div>

                                {/* Confidence */}
                                <div className="flex flex-col lg:items-center justify-center order-2">
                                    <span className="lg:hidden text-[9px] font-black text-slate-300 uppercase tracking-widest mb-1">Accuracy</span>
                                    <p className="font-black text-slate-700 text-base md:text-lg">{scan.confidence}</p>
                                </div>

                                {/* Risk Index */}
                                <div className="flex flex-col lg:items-center justify-center order-3">
                                    <span className="lg:hidden text-[9px] font-black text-slate-300 uppercase tracking-widest mb-1">Risk</span>
                                    <p className={`text-xl font-black ${scan.risk_score > 50 ? 'text-red-600' : 'text-green-600'}`}>
                                        {scan.risk_score}<span className="opacity-20 text-xs ml-0.5">/100</span>
                                    </p>
                                </div>

                                {/* Timestamp */}
                                <div className="flex flex-col lg:items-end justify-center order-4 col-span-1 lg:col-span-1">
                                    <span className="lg:hidden text-[9px] font-black text-slate-300 uppercase tracking-widest mb-1">Timestamp</span>
                                    <div className="lg:text-right">
                                        <p className="text-xs font-black text-slate-600">{new Date(scan.timestamp).toLocaleDateString()}</p>
                                        <p className="text-[10px] font-bold text-slate-300 uppercase">{new Date(scan.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Mobile View Detail Button (Sleek addition) */}
                            <button className="lg:hidden w-full py-4 mt-2 bg-slate-50 hover:bg-blue-50 text-slate-400 hover:text-blue-600 rounded-2xl transition-all border border-transparent hover:border-blue-100 flex items-center justify-center gap-2 text-[10px] font-black uppercase tracking-widest">
                                View Forensic Report <ChevronRight size={14} />
                            </button>

                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
      )}
    </motion.div>
  );
};

export default History;