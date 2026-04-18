import React from 'react';
import { Menu, Bell, ChevronDown, User } from 'lucide-react';

const Topbar = ({ onMenuClick, user }: { onMenuClick: () => void, user: any }) => {
  // Default values until user data is fully loaded
  const userName = user?.name || "User";
  const userEmail = user?.email || "";
  const userPic = user?.picture || null;

  return (
    <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 md:px-10 flex items-center justify-between sticky top-0 z-40">
      {/* Left: Mobile Menu & Breadcrumb */}
      <div className="flex items-center gap-4">
        <button 
          onClick={onMenuClick}
          className="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-xl transition-colors active:scale-90"
        >
          <Menu size={24} />
        </button>
        <h2 className="hidden md:block text-xs font-black text-slate-400 uppercase tracking-[0.2em]">
            PhishGuard Secure Terminal
        </h2>
      </div>

      {/* Right: Actions & Profile */}
      <div className="flex items-center gap-4 md:gap-6">
        {/* Notifications */}
        <button className="relative p-2.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all active:scale-90 group">
          <Bell size={20} />
          <span className="absolute top-2.5 right-2.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white group-hover:animate-pulse" />
        </button>
        
        <div className="h-8 w-[1px] bg-slate-200 mx-2" />

        {/* User Profile Action */}
        <button className="flex items-center gap-3 cursor-pointer group hover:bg-slate-50 p-1.5 pr-3 rounded-2xl transition-all active:scale-95 border border-transparent hover:border-slate-100">
          {/* Circular Image Container */}
          <div className="w-10 h-10 bg-slate-100 rounded-full border-2 border-white shadow-sm overflow-hidden flex items-center justify-center group-hover:border-blue-600 transition-all shrink-0 text-slate-400">
            {userPic ? (
                <img src={userPic} alt="Profile" className="w-full h-full object-cover" />
            ) : (
                <div className="bg-blue-50 text-blue-600 w-full h-full flex items-center justify-center font-black text-sm">
                    {userName.charAt(0)}
                </div>
            )}
          </div>

          {/* User Name & Email Name */}
          <div className="text-left hidden sm:block">
            <p className="text-sm font-black text-slate-900 leading-tight">
                {userName}
            </p>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                {userEmail ? userEmail.split('@')[0] : 'Guest'}
            </p>
          </div>
          <ChevronDown size={14} className="text-slate-300 group-hover:text-slate-900 transition-colors" />
        </button>
      </div>
    </header>
  );
};

export default Topbar;