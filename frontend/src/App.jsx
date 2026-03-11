import { Routes, Route, Link, useLocation, Navigate } from "react-router-dom";
import { LayoutDashboard, UploadCloud, Settings, LogOut } from "lucide-react";
import Analyze from "./pages/Analyze";
import Dashboard from "./pages/Dashboard";
import Auth from "./pages/Auth";
import { useAuthStore } from "./store/useAuthStore";

export default function App() {
  const location = useLocation();
  
  // Connect to the Auth Brain
  const token = useAuthStore((state) => state.token);
  const logout = useAuthStore((state) => state.logout);

  const navItems = [
    { name: "Dashboard", path: "/", icon: <LayoutDashboard size={20} /> },
    { name: "Analyze", path: "/upload", icon: <UploadCloud size={20} /> },
    { name: "Settings", path: "/settings", icon: <Settings size={20} /> },
  ];

  // -------------------------------------------------------------
  // THE VAULT DOOR: If no token exists, ONLY show the Login Screen
  // -------------------------------------------------------------
  if (!token) {
    return (
      <Routes>
        <Route path="/auth" element={<Auth />} />
        {/* If an unauthenticated user tries to go to "/", redirect them to "/auth" */}
        <Route path="*" element={<Navigate to="/auth" replace />} />
      </Routes>
    );
  }

  // -------------------------------------------------------------
  // THE INSIDE: If token exists, show the SaaS App and Sidebar
  // -------------------------------------------------------------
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

        {/* NEW: Sign Out Button at the bottom of the sidebar */}
        <div className="p-4 border-t border-neutral-800">
          <button 
            onClick={logout} 
            className="flex items-center w-full gap-3 px-4 py-3 rounded-lg text-sm font-medium text-red-400 hover:bg-red-500/10 transition-colors"
          >
            <LogOut size={20} />
            Sign Out
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto relative">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/upload" element={<Analyze />} />
          {/* If an authenticated user tries to go to "/auth", redirect them to Dashboard */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}
