import React from 'react';
import { LayoutDashboard, Search, History, Settings, X, LogOut, Zap } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Sidebar = ({ isOpen, setIsOpen }: { isOpen: boolean, setIsOpen: (v: boolean) => void }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    { name: 'Overview', icon: <LayoutDashboard size={20} />, path: '/dashboard' },
    { name: 'URL Scanner', icon: <Search size={20} />, path: '/dashboard/scanner' },
    { name: 'Scan History', icon: <History size={20} />, path: '/dashboard/history' },
    { name: 'Security Lab', icon: <Zap size={20} />, path: '/dashboard/lab' },
    { name: 'Settings', icon: <Settings size={20} />, path: '/dashboard/settings' },
  ];

  const handleLogout = () => {
    // 1. Clear Security Tokens
    localStorage.removeItem('token');
    // 2. Close Sidebar (for mobile)
    setIsOpen(false);
    // 3. Kick back to Login
    navigate('/login');
  };

  return (
    <aside className={`fixed inset-y-0 left-0 z-[200] w-72 bg-white border-r border-slate-200 transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
      <div className="h-full flex flex-col p-6">
        <div className="flex items-center justify-between mb-10 px-2">
          <div className="flex items-center gap-3 text-slate-900">
            <div className="w-10 h-10 rounded-full overflow-hidden border border-slate-100 shadow-sm shrink-0">
               <img src="/logo.png" alt="Logo" className="w-full h-full object-cover" />
            </div>
            <span className="font-bold text-xl tracking-tight">PhishGuard</span>
          </div>
          <button onClick={() => setIsOpen(false)} className="lg:hidden p-2 text-slate-400 hover:text-slate-900 transition-colors"><X size={24} /></button>
        </div>
        <nav className="flex-1 space-y-2">
          {menuItems.map((item) => (
            <Link key={item.name} to={item.path} onClick={() => setIsOpen(false)} className={`flex items-center gap-3 px-4 py-3.5 rounded-2xl font-bold transition-all ${location.pathname === item.path ? 'bg-blue-600 text-white shadow-xl shadow-blue-100' : 'text-slate-500 hover:bg-slate-50 hover:text-blue-600'}`}>
              {item.icon} <span className="text-sm">{item.name}</span>
            </Link>
          ))}
        </nav>
        <div className="mt-auto pt-6 border-t border-slate-100">
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl font-bold text-red-500 hover:bg-red-50 transition-all active:scale-95 group">
            <LogOut size={20} className="group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm">Log Out</span>
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;