import React, { useState } from 'react';
import { Outlet, NavLink } from 'react-router-dom';

export default function Layout() {
  // 1. Add state to remember what the user is searching for
  const [searchQuery, setSearchQuery] = useState('');

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: '㗊' },
    { name: 'Analyze', path: '/analyze', icon: '📈' },
    { name: 'Candidates', path: '/candidates', icon: '👥' },
    { name: 'AI Screening', path: '/ai-screening', icon: '🤖' },
    { name: 'Analytics', path: '/analytics', icon: '📊' },
    { name: 'Settings', path: '/settings', icon: '⚙️' },
  ];

  return (
    <div className="flex h-screen w-full bg-[#F3F4F6] text-[#111827] font-sans overflow-hidden">
      
      {/* 🧭 SIDEBAR */}
      <aside className="w-[260px] bg-[#F8FAFC] border-r border-[#E2E8F0] flex flex-col shrink-0">
        <div className="p-6 pb-8 flex items-center gap-3">
          <div className="w-8 h-8 flex items-center justify-center text-[#3B82F6] font-bold text-xl">H</div>
          <h1 className="text-xl font-bold tracking-wide text-[#111827]">HIREHONE</h1>
        </div>

        <nav className="flex-1 px-4 space-y-1">
          {navItems.map((item) => (
            <NavLink 
              key={item.name} 
              to={item.path}
              className={({ isActive }) => `
                flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors cursor-pointer
                ${isActive ? 'bg-[#DBEAFE] text-[#3B82F6] font-semibold' : 'text-[#6B7280] hover:bg-[#F3F4F6]'}
              `}
            >
              <span className="text-lg opacity-80">{item.icon}</span> 
              {item.name}
            </NavLink>
          ))}
        </nav>
      </aside>

      {/* 🧠 MAIN CONTENT WRAPPER */}
      <main className="flex-1 flex flex-col overflow-hidden">
        
        {/* TOP BAR */}
        <header className="h-[72px] bg-[#FFFFFF] border-b border-[#E5E7EB] flex items-center justify-between px-8 shrink-0">
          <div className="flex items-center gap-2 w-96 bg-[#F3F4F6] px-4 py-2 rounded-lg border border-[#E5E7EB] focus-within:border-[#3B82F6] focus-within:ring-1 focus-within:ring-[#3B82F6] transition-all">
            <span className="text-[#9CA3AF]">🔍</span>
            <input 
              type="text" 
              value={searchQuery} // 2. Bind the input to the state
              onChange={(e) => setSearchQuery(e.target.value)} // 3. Update state as you type
              placeholder="Search candidates by name, skills, role..." 
              className="bg-transparent border-none focus:outline-none text-sm w-full text-[#111827] placeholder-[#9CA3AF]" 
            />
          </div>
          <div className="flex items-center gap-4">
            <button className="text-[#6B7280] hover:text-[#111827]">🔔</button>
            <div className="w-8 h-8 rounded-full overflow-hidden border border-[#E5E7EB]">
              <img src="https://ui-avatars.com/api/?name=Recruiter&background=3B82F6&color=fff" alt="User" />
            </div>
          </div>
        </header>

        {/* PAGE CONTENT INJECTION */}
        <div className="flex-1 overflow-y-auto">
          {/* 4. Pass the searchQuery down to whatever page is currently open! */}
          <Outlet context={{ searchQuery }} />
        </div>
      </main>
    </div>
  );
}