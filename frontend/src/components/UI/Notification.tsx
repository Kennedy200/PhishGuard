import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, CheckCircle2, X } from 'lucide-react';

export const Notification = ({ message, type, onClose }: { message: string, type: 'error' | 'success', onClose: () => void }) => (
  <motion.div 
    initial={{ opacity: 0, y: -20, scale: 0.9 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    exit={{ opacity: 0, scale: 0.9 }}
    className={`fixed top-10 right-10 z-[200] p-4 rounded-2xl shadow-2xl border flex items-center gap-4 min-w-[320px] ${
      type === 'success' ? 'bg-white border-green-100 text-green-600' : 'bg-white border-red-100 text-red-600'
    }`}
  >
    {type === 'success' ? <CheckCircle2 size={24} /> : <AlertCircle size={24} />}
    <div className="flex-1">
        <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-0.5">{type}</p>
        <p className="text-sm font-bold text-slate-900 leading-tight">{message}</p>
    </div>
    <button onClick={onClose} className="text-slate-300 hover:text-slate-500 transition-colors">
        <X size={18} />
    </button>
  </motion.div>
);