import { Routes, Route, Link, useLocation } from "react-router-dom";
import { LayoutDashboard, UploadCloud, Settings } from "lucide-react";
import Analyze from "./pages/Analyze";
import Dashboard from "./pages/Dashboard";

export default function App() {
  const location = useLocation();

  const navItems = [
    { name: "Dashboard", path: "/", icon: <LayoutDashboard size={20} /> },
    { name: "Analyze", path: "/upload", icon: <UploadCloud size={20} /> },
    { name: "Settings", path: "/settings", icon: <Settings size={20} /> },
  ];

  return (
    <div className="flex h-screen bg-[#0a0a0a] text-neutral-200 font-sans">
      <aside className="w-64 border-r border-neutral-800 bg-[#0f0f0f] flex flex-col">
        <div className="p-6 border-b border-neutral-800">
          <h1 className="text-2xl font-black tracking-tighter text-white">
            Hire<span className="text-blue-500">Hone</span>
          </h1>
          <p className="text-xs text-neutral-500 font-mono mt-1">AI Matchmaker v1.0</p>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                location.pathname === item.path
                  ? "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                  : "hover:bg-neutral-800/50 text-neutral-400 hover:text-neutral-200"
              }`}
            >
              {item.icon}
              {item.name}
            </Link>
          ))}
        </nav>
      </aside>

      <main className="flex-1 overflow-y-auto relative">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/upload" element={<Analyze />} />
        </Routes>
      </main>
    </div>
  );
}