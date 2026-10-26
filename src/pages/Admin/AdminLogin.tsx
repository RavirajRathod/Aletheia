import * as React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Shield, Lock, Mail, Eye, EyeOff, Loader2, ArrowRight } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { adminService } from "@/features/admin/services/admin.service";
import { useAdminAuthStore } from "@/features/admin/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function AdminLogin() {
  const navigate = useNavigate();
  const setAdminAuth = useAdminAuthStore((state) => state.setAdminAuth);

  const [email, setEmail] = useState("aletheius0@gmail.com");
  const [password, setPassword] = useState("Password123!");
  const [showPassword, setShowPassword] = useState(false);

  const loginMutation = useMutation({
    mutationFn: () => adminService.login({ email, password }),
    onSuccess: (data) => {
      setAdminAuth(data.admin, data.token);
      toast.success(`Welcome back, ${data.admin.name || "Administrator"}!`);
      navigate("/admin/users");
    },
    onError: (err: any) => {
      const msg = err.response?.data?.message || err.message || "Failed to authenticate administrator";
      toast.error(msg);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error("Please fill in both email and password");
      return;
    }
    loginMutation.mutate();
  };

  return (
    <div className="min-h-screen bg-[#060608] flex items-center justify-center p-4 relative overflow-hidden font-sans">
      {/* Background ambient glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-yellow-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[300px] h-[300px] bg-amber-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="w-full max-w-md relative z-10">
        {/* Portal card */}
        <div className="bg-[#0e0e12]/90 border border-white/10 rounded-3xl p-8 backdrop-blur-xl shadow-2xl">
          {/* Brand & Badge */}
          <div className="flex flex-col items-center text-center mb-8">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-500 to-yellow-400 flex items-center justify-center text-black shadow-lg shadow-yellow-500/25 mb-4">
              <Shield size={28} strokeWidth={2.5} />
            </div>
            <div className="flex items-center gap-2 mb-1">
              <h1 className="text-2xl font-black text-white tracking-tight">Admin Portal</h1>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-yellow-500/15 text-yellow-400 border border-yellow-500/25">
                SECURE
              </span>
            </div>
            <p className="text-xs text-zinc-400">
              Sign in with your administrative credentials to manage Aletheia
            </p>
          </div>

          {/* Preset hint banner */}
          <div className="mb-6 p-3.5 rounded-2xl bg-yellow-500/5 border border-yellow-500/15 text-xs text-zinc-300">
            <div className="flex items-center justify-between mb-1">
              <span className="font-semibold text-yellow-400">Default Super Admin</span>
              <span className="text-[10px] text-zinc-500 font-mono">SEEDED</span>
            </div>
            <p className="text-[11px] text-zinc-400">
              Email: <span className="text-white font-mono">aletheius0@gmail.com</span>
              <br />
              Password: <span className="text-white font-mono">Password123!</span>
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300">Admin Email</label>
              <div className="relative">
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@aletheia.com"
                  className="bg-zinc-900/80 border-white/10 text-white placeholder:text-zinc-600 pl-10 h-11 rounded-xl"
                  required
                />
                <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300">Admin Password</label>
              <div className="relative">
                <Input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="bg-zinc-900/80 border-white/10 text-white placeholder:text-zinc-600 pl-10 pr-10 h-11 rounded-xl"
                  required
                />
                <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 transition-colors"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              disabled={loginMutation.isPending}
              className="w-full mt-2 h-11 rounded-xl bg-yellow-500 hover:bg-yellow-400 text-black font-bold text-sm shadow-lg shadow-yellow-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              {loginMutation.isPending ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Authenticating...
                </>
              ) : (
                <>
                  Enter Admin Console
                  <ArrowRight size={16} />
                </>
              )}
            </Button>
          </form>

          {/* Footer Back link */}
          <div className="mt-6 pt-4 border-t border-white/5 text-center">
            <a
              href="/"
              className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors"
            >
              ← Return to standard user login
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
