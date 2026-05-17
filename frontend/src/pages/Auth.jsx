import { useState } from "react";
import { useAuthStore } from "../store/useAuthStore";
import { useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  
  const login = useAuthStore((state) => state.login);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    const endpoint = isLogin ? "/api/auth/login" : "/api/auth/register";
    
    try {
      // 1. Send the initial Login or Register request
      const response = await fetch(`${import.meta.env.VITE_API_URL}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        if (isLogin) {
          // Standard Login: Save token and open the vault
          login(data.user, data.token);
          navigate("/");
        } else {
          // 🚀 THE UPGRADE: Seamless Auto-Login after Registration
          // Instead of showing an alert, we instantly log them in behind the scenes
const autoLoginResponse = await fetch(`${import.meta.env.VITE_API_URL}/api/auth/login`, {            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
          });
          
        
          const autoLoginData = await autoLoginResponse.json();
          
          if (autoLoginResponse.ok) {
            login(autoLoginData.user, autoLoginData.token);
            navigate("/"); // Warp them straight to the Dashboard
          } else {
            // Fallback just in case the backend trips up
            setIsLogin(true);
            setPassword("");
          }
        }
      } else {
        alert(data.error || "Authentication failed");
      }
    } catch (error) {
      console.error("Auth Error:", error);
      alert("Could not connect to server.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a] p-4">
      <div className="w-full max-w-md bg-[#0f0f0f] border border-neutral-800 rounded-2xl p-8 shadow-2xl">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-black text-white tracking-tight mb-2">
            Hire<span className="text-blue-500">Hone</span>
          </h1>
          <p className="text-neutral-400">
            {isLogin ? "Welcome back, Recruiter." : "Initialize your workspace."}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-neutral-400 mb-1">Email Protocol</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors"
              placeholder="admin@hirehone.ai"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-400 mb-1">Security Key (Password)</label>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors"
              placeholder="••••••••"
            />
          </div>

          <button 
            type="submit" 
            disabled={isLoading}
            className="w-full py-3 mt-4 bg-blue-600 hover:bg-blue-500 disabled:bg-neutral-800 text-white font-bold rounded-lg transition-colors flex justify-center items-center gap-2"
          >
            {isLoading ? <Loader2 className="animate-spin" size={20} /> : (isLogin ? "Authenticate" : "Create Account")}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button 
            onClick={() => setIsLogin(!isLogin)}
            className="text-sm text-neutral-500 hover:text-white transition-colors"
          >
            {isLogin ? "Need access? Register here." : "Already have clearance? Log in."}
          </button>
        </div>
      </div>
    </div>
  );
}