import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, ArrowLeft, Loader2, CheckCircle2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useGoogleLogin } from '@react-oauth/google';
import axios from 'axios';
import { Notification } from '../UI/Notification';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{message: string, type: 'success' | 'error'} | null>(null);
  
  const navigate = useNavigate();

  // --- STANDARD LOGIN ---
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post('http://localhost:8000/login', { email, password });
      
      localStorage.setItem('token', response.data.access_token);
      setToast({ message: "Login successful! Welcome back.", type: 'success' });
      setTimeout(() => navigate('/dashboard'), 2000); // Redirect to dashboard
    } catch (err: any) {
      setToast({ message: err.response?.data?.detail || "Invalid credentials", type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  // --- GOOGLE LOGIN ---
  const loginWithGoogle = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      setLoading(true);
      try {
        const res = await axios.post('http://localhost:8000/auth/google', {
          token: tokenResponse.access_token
        });
        localStorage.setItem('token', res.data.access_token);
        setToast({ message: "Authenticated via Google!", type: 'success' });
        setTimeout(() => navigate('/dashboard'), 2000);
      } catch (err) {
        setToast({ message: "Google Auth Failed", type: 'error' });
      } finally {
        setLoading(false);
      }
    },
    onError: () => setToast({ message: "Google Login Cancelled", type: 'error' }),
  });

  return (
    <div className="min-h-screen w-full flex bg-blue-600 overflow-hidden font-sans">
      <AnimatePresence>
        {toast && <Notification message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      </AnimatePresence>

      {/* --- LEFT SIDE: FORM CARD --- */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12 relative bg-blue-600 lg:bg-transparent order-2 lg:order-1">
        <motion.div 
          initial={{ opacity: 0, x: -30 }} 
          animate={{ opacity: 1, x: 0 }} 
          className="w-full max-w-[480px] bg-white rounded-[3rem] p-8 md:p-12 shadow-2xl relative overflow-hidden"
        >
          <div className="mb-10 text-center lg:text-left">
            <h2 className="text-4xl font-black text-slate-900 mb-2 tracking-tight">Welcome Back</h2>
            <p className="text-slate-500 font-bold text-sm">Sign in to manage your security.</p>
          </div>

          <button 
            onClick={() => loginWithGoogle()}
            className="w-full flex items-center justify-center gap-3 py-4 border-2 border-slate-100 rounded-2xl font-bold text-slate-700 hover:bg-slate-50 transition-all mb-8 active:scale-95"
          >
             <svg width="20" height="20" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
             Log in with Google
          </button>

          <form className="space-y-5" onSubmit={handleLogin}>
            <div className="relative group">
              <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={18} />
              <input 
                required type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-14 pr-6 py-5 bg-slate-50 border-2 border-transparent focus:border-blue-600 focus:bg-white rounded-[1.25rem] outline-none font-bold transition-all text-slate-900"
              />
            </div>
            <div className="relative group">
              <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={18} />
              <input 
                required type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-14 pr-6 py-5 bg-slate-50 border-2 border-transparent focus:border-blue-600 focus:bg-white rounded-[1.25rem] outline-none font-bold transition-all text-slate-900"
              />
            </div>
            <button disabled={loading} className="w-full bg-slate-900 text-white py-5 rounded-[1.25rem] font-bold hover:bg-slate-800 transition-all flex items-center justify-center gap-3">
              {loading ? <Loader2 className="animate-spin" /> : "Log In"}
            </button>
          </form>

          <p className="mt-10 text-center text-sm font-bold text-slate-500">
            Don't have an account? <Link to="/signup" className="text-blue-600 hover:underline">Sign up</Link>
          </p>
        </motion.div>
      </div>

      {/* --- RIGHT SIDE: BRANDING (Hidden on Mobile) --- */}
      <div className="hidden lg:flex flex-1 flex-col justify-between p-16 relative order-2">
        <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-white/10 rounded-full blur-[120px]" />
        
        <Link to="/" className="flex items-center gap-2 text-white/80 hover:text-white transition-colors z-10 self-end">
           <span className="font-bold text-xs uppercase tracking-[0.2em]">Back to Home</span> <ArrowLeft className="rotate-180" size={18} />
        </Link>

        <div className="z-10 text-right">
          <div className="w-20 h-20 bg-white rounded-full p-1 shadow-2xl mb-8 ml-auto flex items-center justify-center overflow-hidden border-4 border-white/20">
            <img src="/logo.png" alt="Logo" className="w-full h-full object-cover rounded-full" />
          </div>

          <h1 className="text-6xl font-black text-white leading-[1.1] tracking-tighter mb-6">
            Secure access to <br /> 
            <span className="text-blue-200 italic">your dashboard.</span>
          </h1>
          
          <p className="text-blue-100 text-xl font-medium max-w-md ml-auto leading-relaxed">
            Monitor, analyze, and protect. All your security tools in one powerful interface.
          </p>
        </div>

        <div className="z-10 text-blue-200/50 text-xs font-bold uppercase tracking-[0.3em] text-right">
          © 2026 PhishGuard AI Systems
        </div>
      </div>
    </div>
  );
};

export default Login;