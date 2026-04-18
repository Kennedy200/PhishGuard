import React from 'react';
import { useNavigate } from 'react-router-dom';
import { LayoutDashboard, Globe, Shield, LogOut, BarChart } from 'lucide-react';

const Dashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className="flex h-screen bg-gray-100 font-sans">
      
      {/* --- SCRAPPY SIDEBAR --- */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col p-6">
        <h2 className="text-xl font-bold mb-10 flex items-center gap-2">
            <Shield size={24} className="text-blue-400" /> PhishGuard
        </h2>
        
        <nav className="flex-1 space-y-4">
          <div className="flex items-center gap-3 p-3 bg-blue-600 rounded-lg cursor-pointer">
            <LayoutDashboard size={20} /> Dashboard
          </div>
          <div className="flex items-center gap-3 p-3 hover:bg-slate-800 rounded-lg cursor-pointer text-slate-400">
            <Globe size={20} /> URL Scanner
          </div>
          <div className="flex items-center gap-3 p-3 hover:bg-slate-800 rounded-lg cursor-pointer text-slate-400">
            <BarChart size={20} /> History
          </div>
        </nav>

        <button 
          onClick={handleLogout}
          className="mt-auto flex items-center gap-3 p-3 hover:bg-red-500/20 text-red-400 rounded-lg transition-colors"
        >
          <LogOut size={20} /> Logout
        </button>
      </aside>

      {/* --- MAIN CONTENT --- */}
      <main className="flex-1 flex flex-col overflow-hidden">
        
        {/* Top Bar */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8">
          <span className="font-bold text-gray-700">User Session Active</span>
          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">
            U
          </div>
        </header>

        {/* Dashboard Area */}
        <div className="p-8 overflow-y-auto">
          <h1 className="text-2xl font-black text-gray-900 mb-8 tracking-tight">System Overview</h1>

          {/* Scrappy Stats Row */}
          <div className="grid grid-cols-3 gap-6 mb-10">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <div className="text-gray-400 text-xs font-bold uppercase mb-2">Total Scans</div>
                <div className="text-3xl font-black">128</div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <div className="text-gray-400 text-xs font-bold uppercase mb-2">Threats Caught</div>
                <div className="text-3xl font-black text-red-500">14</div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <div className="text-gray-400 text-xs font-bold uppercase mb-2">Safe Sites</div>
                <div className="text-3xl font-black text-green-500">114</div>
            </div>
          </div>

          {/* Scrappy URL Scanner Box */}
          <div className="bg-white p-10 rounded-[2rem] border-2 border-dashed border-gray-200 text-center">
             <h3 className="text-lg font-bold mb-4">Quick URL Scan</h3>
             <div className="flex gap-4 max-w-2xl mx-auto">
                <input 
                    type="text" 
                    placeholder="Enter URL to test machine learning models..."
                    className="flex-1 px-6 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none"
                />
                <button className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold">Scan Now</button>
             </div>
             <p className="mt-4 text-xs text-gray-400 font-medium">Model: Random Forest Ensemble v1.0.2</p>
          </div>
        </div>
      </main>

    </div>
  );
};

export default Dashboard;