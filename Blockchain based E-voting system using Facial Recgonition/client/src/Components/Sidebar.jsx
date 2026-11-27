import React, { useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  UserCheck,
  Vote,
  RefreshCw,
  Award,
  LogOut,
  ShieldCheck,
  ArrowLeft,
  Menu,
  X,
} from "lucide-react";

const Sidebar = () => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const menuItems = [
    {
      title: "Dashboard",
      icon: <LayoutDashboard className="w-4 h-4" />,
      link: "/admin/dashboard",
    },
    {
      title: "Voters Registry",
      icon: <Users className="w-4 h-4" />,
      link: "/admin/user",
    },
    {
      title: "Candidate Profiles",
      icon: <UserCheck className="w-4 h-4" />,
      link: "/admin/candidate",
    },
    {
      title: "Elections Manager",
      icon: <Vote className="w-4 h-4" />,
      link: "/admin/election",
    },
    {
      title: "Phase Switcher",
      icon: <RefreshCw className="w-4 h-4" />,
      link: "/admin/phase",
    },
    {
      title: "Audit Results",
      icon: <Award className="w-4 h-4" />,
      link: "/admin/result",
    },
    {
      title: "Logout Session",
      icon: <LogOut className="w-4 h-4" />,
      link: "/admin/logout",
    },
  ];

  const isActive = (path) => {
    return location.pathname === path || (path !== "/admin/dashboard" && location.pathname.startsWith(path));
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-950 text-slate-100">
      {/* Mobile Header Bar */}
      <div className="md:hidden flex items-center justify-between p-4 border-b border-slate-800 bg-slate-950">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <span className="font-bold text-white tracking-tight">VeriVote Admin</span>
        </div>
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2 rounded-lg text-slate-400 hover:text-white bg-slate-900 border border-slate-800"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Sidebar Navigation */}
      <aside
        className={`w-full md:w-64 bg-slate-950 border-r border-slate-850 p-5 flex flex-col justify-between shrink-0 ${
          mobileOpen ? "block" : "hidden md:flex"
        }`}
      >
        <div className="space-y-6">
          {/* Brand Emblem */}
          <div className="flex items-center gap-3 px-2 py-1">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/20 via-indigo-500/20 to-purple-500/20 border border-cyan-500/30 flex items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.25)]">
              <ShieldCheck className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-base tracking-tight text-white">
                  VeriVote
                </span>
                <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 uppercase tracking-wider">
                  Admin
                </span>
              </div>
              <span className="text-[10px] text-slate-400 font-mono">
                Command Center
              </span>
            </div>
          </div>

          <hr className="border-slate-850" />

          {/* Navigation Items */}
          <nav className="space-y-1.5">
            {menuItems.map((item) => {
              const active = isActive(item.link);
              return (
                <Link
                  key={item.link}
                  to={item.link}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    active
                      ? "bg-cyan-500/15 text-cyan-400 border border-cyan-500/30 shadow-[0_0_15px_-3px_rgba(6,182,212,0.25)]"
                      : "text-slate-400 hover:text-white hover:bg-slate-900 border border-transparent"
                  }`}
                >
                  <span className={active ? "text-cyan-400" : "text-slate-400"}>
                    {item.icon}
                  </span>
                  <span>{item.title}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer Shortcut to Voter Portal */}
        <div className="pt-6 border-t border-slate-850 space-y-3">
          <Link
            to="/"
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-900 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-cyan-400" />
            <span>Switch to Voter Portal</span>
          </Link>

          <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-850 text-[11px] text-slate-400 flex items-center justify-between">
            <span className="font-mono">admin@gmail.com</span>
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          </div>
        </div>
      </aside>

      {/* Main Content Pane */}
      <main className="flex-1 min-h-screen bg-slate-950 p-6 md:p-10 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default Sidebar;
