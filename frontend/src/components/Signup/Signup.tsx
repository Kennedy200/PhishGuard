import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, ArrowLeft, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useGoogleLogin } from '@react-oauth/google'; 
import axios from 'axios';

const Signup = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  
  const navigate = useNavigate();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      const response = await axios.post('http://localhost:8000/signup', { 
        email: email, 
        password: password 
      });
      
      setSuccess(true);
      // FIXED: Redirect to dashboard instead of Home
      setTimeout(() => navigate('/dashboard'), 2000); 
    } catch (err: any) {
      setError(err.response?.data?.detail || "Connection failed. Please check your backend.");
    } finally {
      setLoading(false);
    }
  };

  // --- REAL GOOGLE SIGNUP LOGIC ---
  const handleGoogleSignup = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      setLoading(true);
      setError('');
      try {
        const response = await axios.post('http://localhost:8000/auth/google', {
          token: tokenResponse.access_token 
        });
        
        // Store the JWT token returned by our backend
        localStorage.setItem('token', response.data.access_token);
        setSuccess(true);
        
        // FIXED: Redirect to dashboard instead of Home
        setTimeout(() => navigate('/dashboard'), 2000);
      } catch (err: any) {
        setError("Google Authentication failed. Please try again.");
      } finally {
        setLoading(false);
      }
    },
    onError: () => setError("Google Login was unsuccessful. Try again."),
  });

  return (
    <div className="min-h-screen w-full flex bg-blue-600 overflow-hidden font-sans text-slate-900">
      
      {/* --- LEFT SIDE: BRANDING --- */}
      <div className="hidden lg:flex flex-1 flex-col justify-between p-16 relative">
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-white/10 rounded-full blur-[120px]" />
        
        <Link to="/" className="flex items-center gap-2 text-white/80 hover:text-white transition-colors z-10 w-fit">
          <ArrowLeft size={18} /> <span className="font-bold text-xs uppercase tracking-[0.2em]">Back to Home</span>
        </Link>

        <div className="z-10">
          <div className="w-20 h-20 bg-white rounded-full p-1 shadow-2xl mb-8 flex items-center justify-center overflow-hidden border-4 border-white/20">
            <img src="/logo.png" alt="Logo" className="w-full h-full object-cover rounded-full" />
          </div>

          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-6xl font-black text-white leading-[1.1] tracking-tighter mb-6"
          >
            The frontier of <br /> 
            <span className="text-blue-200 italic">cyber defense.</span>
          </motion.h1>
          
          <p className="text-blue-100 text-xl font-medium max-w-md leading-relaxed">
            Join a community of users leveraging advanced AI to eliminate phishing threats in real-time.
          </p>
        </div>

        <div className="z-10 text-blue-200/50 text-xs font-bold uppercase tracking-[0.3em]">
          © 2026 PhishGuard AI Systems
        </div>
      </div>

      {/* --- RIGHT SIDE: FORM CARD --- */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12 relative bg-blue-600 lg:bg-transparent">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-[480px] bg-white rounded-[3rem] p-8 md:p-12 shadow-[0_40px_100px_rgba(0,0,0,0.25)] relative overflow-hidden"
        >
          {/* SUCCESS OVERLAY */}
          <AnimatePresence>
            {success && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute inset-0 z-50 bg-white flex flex-col items-center justify-center text-center p-8"
              >
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6"
                >
                  <CheckCircle2 size={40} />
                </motion.div>
                <h3 className="text-2xl font-black text-slate-900 mb-2 tracking-tight text-slate-900">Access Granted</h3>
                <p className="text-slate-500 font-bold">Identity verified. Entering dashboard...</p>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mb-10 text-center lg:text-left">
            <h2 className="text-4xl font-black text-slate-900 mb-2 tracking-tight">Create Account</h2>
            <p className="text-slate-500 font-bold text-sm">Start securing your digital identity today.</p>
          </div>

          {/* ERROR NOTIFICATION */}
          <AnimatePresence>
            {error && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-6 p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-3 text-red-600"
              >
                <AlertCircle size={18} />
                <span className="text-xs font-bold uppercase tracking-wide">{error}</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* REAL GOOGLE BUTTON */}
          <button 
            type="button"
            onClick={() => handleGoogleSignup()}
            className="w-full flex items-center justify-center gap-3 py-4 border-2 border-slate-100 rounded-2xl font-bold text-slate-700 hover:bg-slate-50 hover:border-slate-200 transition-all mb-8 active:scale-95"
          >
             <svg width="20" height="20" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
             </svg>
             Continue with Google
          </button>

          <div className="relative mb-8 text-center">
            <hr className="border-slate-100" />
            <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-4 text-[10px] font-black text-slate-300 uppercase tracking-[0.2em]">Or use email</span>
          </div>

          {/* SIGNUP FORM */}
          <form className="space-y-5" onSubmit={handleSignup}>
            <div className="relative group">
              <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={18} />
              <input 
                required
                type="email" 
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-14 pr-6 py-5 bg-slate-50 border-2 border-transparent focus:border-blue-600 focus:bg-white rounded-[1.25rem] outline-none font-bold transition-all text-slate-900"
              />
            </div>

            <div className="relative group">
              <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={18} />
              <input 
                required
                type="password" 
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-14 pr-6 py-5 bg-slate-50 border-2 border-transparent focus:border-blue-600 focus:bg-white rounded-[1.25rem] outline-none font-bold transition-all text-slate-900"
              />
            </div>

            <button 
              disabled={loading}
              className="w-full bg-slate-900 text-white py-5 rounded-[1.25rem] font-bold hover:bg-slate-800 transition-all flex items-center justify-center gap-3 disabled:opacity-70 shadow-xl shadow-slate-200"
            >
              {loading ? (
                <div className="flex items-center gap-2">
                    <Loader2 className="animate-spin" size={20} />
                    <span>Verifying...</span>
                </div>
              ) : "Create Account"}
            </button>
          </form>

          <p className="mt-10 text-center text-sm font-bold text-slate-500">
            Already have an account? <Link to="/login" className="text-blue-600 hover:underline">Log in</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Signup;