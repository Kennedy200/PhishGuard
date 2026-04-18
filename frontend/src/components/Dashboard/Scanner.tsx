import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Globe, ShieldCheck, ShieldAlert, Cpu, Activity,
  AlertCircle, CheckCircle2, Loader2, FileDown, Info
} from 'lucide-react';
import axios from 'axios';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

const Scanner = () => {
  const [url, setUrl] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [scanPhase, setScanPhase] = useState(0);
  const [selectedModel, setSelectedModel] = useState('Ensemble (All)');
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState('');

  const phases = [
    "Extracting URL features...",
    "Analyzing DOM structure...",
    "Querying blacklist databases...",
    "Running Neural Inference..."
  ];

  const handleScan = async () => {
    if (!url) return;
    setIsScanning(true);
    setResult(null);
    setError('');
    setScanPhase(0);

    const phaseInterval = setInterval(() => {
      setScanPhase((prev) => (prev < phases.length - 1 ? prev + 1 : prev));
    }, 800);

    try {
      const token = localStorage.getItem('token');
      const response = await axios.post('http://localhost:8000/analyze', {
        url: url,
        model: selectedModel
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setTimeout(() => {
        clearInterval(phaseInterval);
        setResult(response.data);
        setIsScanning(false);
      }, 3200);

    } catch (err: any) {
      clearInterval(phaseInterval);
      setIsScanning(false);
      setError("Analysis Engine offline. Please check backend connection.");
    }
  };

  const exportForensicsPDF = () => {
    if (!result) return;
    const doc = new jsPDF();
    const timestamp = new Date().toLocaleString();

    doc.setFillColor(37, 99, 235);
    doc.rect(0, 0, 210, 40, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(24);
    doc.text("PHISHGUARD FORENSIC REPORT", 20, 25);
    
    doc.setTextColor(100, 116, 139);
    doc.setFontSize(10);
    doc.text(`Generated on: ${timestamp}`, 20, 50);
    doc.text(`Analysis Mode: ${selectedModel}`, 20, 56);

    doc.setTextColor(15, 23, 42);
    doc.setFontSize(14);
    doc.text("TARGET INFORMATION", 20, 75);
    doc.setFontSize(11);
    doc.text(`Target URL: ${url}`, 20, 85);
    doc.text(`ML Detection Result: ${result.status.toUpperCase()}`, 20, 92);
    doc.text(`Confidence Score: ${result.confidence}`, 20, 99);
    doc.text(`Composite Threat Index: ${result.riskScore}/100`, 20, 106);

    doc.setFontSize(14);
    doc.text("FORENSIC EXPLANATION", 20, 125);
    doc.setFontSize(10);
    const splitExplanation = doc.splitTextToSize(result.explanation, 170);
    doc.text(splitExplanation, 20, 135);

    const tableData = result.features.map((f: any) => [
        f.name, 
        f.status ? "PASSED" : "FAILED", 
        f.status ? "Clean heuristic match" : "Anomalous pattern detected"
    ]);

    autoTable(doc, {
      startY: 160,
      head: [['Security Feature', 'Status', 'Observation']],
      body: tableData,
      theme: 'striped',
      headStyles: { fillColor: [37, 99, 235] }
    });

    doc.save(`PhishGuard_Forensics_${Date.now()}.pdf`);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="pb-20">
      
      {/* Header Area */}
      <div className="mb-8 md:mb-12 px-2">
        <h1 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight mb-2 uppercase">Neural Analysis Engine</h1>
        <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px] md:text-xs">Deep heuristic and multi-model machine learning inspection.</p>
      </div>

      {/* Main Input Card */}
      <div className="bg-white p-6 md:p-12 rounded-[2rem] md:rounded-[3rem] border border-slate-100 shadow-xl shadow-blue-900/5 mb-8 md:mb-12">
        <div className="max-w-4xl mx-auto">
          
          {/* Model Selector - Fixed for Mobile (Horizontal Scroll) */}
          <div className="flex items-center gap-2 mb-8 p-1.5 bg-slate-50 rounded-2xl overflow-x-auto no-scrollbar whitespace-nowrap">
            {['Ensemble (All)', 'Random Forest', 'Neural Network', 'SVM Classifier'].map((model) => (
              <button
                key={model}
                onClick={() => setSelectedModel(model)}
                disabled={isScanning}
                className={`px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shrink-0 ${
                  selectedModel === model 
                  ? 'bg-white text-blue-600 shadow-sm border border-slate-200' 
                  : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                {model}
              </button>
            ))}
          </div>

          {/* Input Group - Fixed for Mobile Stacking */}
          <div className="flex flex-col md:flex-row gap-3 mb-4">
            <div className="relative flex-1 group">
                <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors">
                    <Globe size={20} />
                </div>
                <input 
                    type="text" 
                    placeholder="Enter URL to analyze..."
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    disabled={isScanning}
                    className="w-full pl-14 pr-6 py-5 bg-slate-50 border-2 border-transparent focus:border-blue-600 focus:bg-white rounded-2xl outline-none font-bold text-base transition-all text-slate-900"
                />
            </div>
            <button 
              onClick={handleScan}
              disabled={isScanning || !url}
              className="bg-blue-600 text-white px-8 py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-blue-700 shadow-lg shadow-blue-200 active:scale-95 disabled:opacity-50 text-sm transition-all flex items-center justify-center gap-3"
            >
              {isScanning ? <Loader2 className="animate-spin" size={20} /> : "Scan URL"}
            </button>
          </div>

          {error && (
             <div className="mt-4 p-4 bg-red-50 text-red-600 rounded-xl border border-red-100 text-[10px] font-black uppercase flex items-center gap-2">
                <AlertCircle size={14} /> {error}
             </div>
          )}

          {!error && (
            <div className="flex items-center gap-2 px-2 text-slate-400 text-[10px] font-black uppercase tracking-[0.2em]">
                <Activity size={14} className="text-blue-600" /> Mode: {selectedModel} Terminal
            </div>
          )}
        </div>
      </div>

      {/* Analysis Loading State */}
      <AnimatePresence>
        {isScanning && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="max-w-2xl mx-auto bg-white p-8 md:p-12 rounded-[2.5rem] border border-slate-100 shadow-2xl text-center"
          >
            <div className="relative w-24 h-24 md:w-32 md:h-32 mx-auto mb-8 md:mb-10">
              <div className="absolute inset-0 border-4 border-blue-50 rounded-full" />
              <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }} className="absolute inset-0 border-4 border-t-blue-600 rounded-full shadow-[0_0_15px_rgba(37,99,235,0.3)]" />
              <div className="absolute inset-0 flex items-center justify-center text-blue-600">
                <Cpu size={32} className="animate-pulse" />
              </div>
            </div>
            <h3 className="text-xl md:text-2xl font-black text-slate-900 mb-2 tracking-tight">{phases[scanPhase]}</h3>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[9px]">PhishGuard Security Protocol v1.4.2</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* RESULTS DISPLAY - Fixed for Mobile stacking */}
      <AnimatePresence>
        {result && (
          <div className="max-w-6xl mx-auto space-y-6 md:space-y-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
                {/* Status Card */}
                <div className={`lg:col-span-2 p-6 md:p-10 rounded-[2.5rem] border-2 ${
                result.status === 'Phishing' ? 'bg-red-50/50 border-red-100' : 'bg-green-50/50 border-green-100'
                }`}>
                    <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8 text-center md:text-left">
                        <div className={`w-20 h-20 md:w-24 md:h-24 rounded-2xl md:rounded-[2rem] flex items-center justify-center shadow-xl ${
                        result.status === 'Phishing' ? 'bg-red-600 text-white shadow-red-200' : 'bg-green-600 text-white shadow-green-200'
                        }`}>
                            {result.status === 'Phishing' ? <ShieldAlert size={40} /> : <ShieldCheck size={40} />}
                        </div>
                        <div>
                            <h2 className={`text-4xl md:text-6xl font-black tracking-tighter mb-2 ${
                                result.status === 'Phishing' ? 'text-red-600' : 'text-green-600'
                            }`}>{result.status}</h2>
                            <p className="text-slate-600 font-bold text-base md:text-lg">
                                The system is <span className="text-slate-900 underline decoration-blue-600 decoration-2 underline-offset-4">{result.confidence}</span> confident.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Risk Gauge Card */}
                <div className="bg-slate-900 p-8 md:p-10 rounded-[2.5rem] text-white flex flex-col items-center justify-center relative overflow-hidden shadow-2xl">
                    <div className="absolute top-[-20%] right-[-20%] w-64 h-64 bg-blue-600/20 rounded-full blur-[80px]" />
                    <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-4">Threat Index</p>
                    <div className="text-7xl md:text-8xl font-black mb-2 tracking-tighter tabular-nums text-white">
                        {result.riskScore}<span className="text-blue-600">.</span>
                    </div>
                    <button onClick={exportForensicsPDF} className="mt-6 md:mt-10 w-full py-4 bg-white/10 hover:bg-white text-white hover:text-slate-900 rounded-2xl font-black uppercase tracking-widest text-[10px] transition-all border border-white/5 flex items-center justify-center gap-2">
                        <FileDown size={16} /> Export Forensics
                    </button>
                </div>
            </motion.div>

            {/* Forensics Details Card (XAI) */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white p-6 md:p-12 rounded-[2.5rem] border border-slate-100 shadow-sm relative overflow-hidden">
                <h4 className="text-[9px] font-black text-slate-400 uppercase tracking-[0.3em] mb-4 flex items-center gap-2">
                    <Info size={14} className="text-blue-600" /> Neural Forensics Breakdown
                </h4>
                <p className="text-slate-700 text-lg md:text-2xl font-medium leading-relaxed italic mb-8">
                    "{result.explanation}"
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 pt-8 border-t border-slate-50">
                    {result.features.map((f: any, i: number) => (
                        <div key={i} className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex items-center gap-3">
                            {f.status ? <CheckCircle2 size={16} className="text-green-500" /> : <AlertCircle size={16} className="text-red-500" />}
                            <span className="text-[9px] font-black uppercase tracking-widest text-slate-500">{f.name}</span>
                        </div>
                    ))}
                </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Scanner;