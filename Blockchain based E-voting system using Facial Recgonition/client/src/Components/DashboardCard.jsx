import React from "react";
import { Users, ArrowUpRight } from "lucide-react";

const DashboardCard = ({ title, data, icon, sub }) => {
  return (
    <div className="glass-card rounded-2xl p-6 border border-slate-800/80 bg-slate-900/60 hover:border-cyan-500/40 hover:shadow-[0_12px_30px_-10px_rgba(6,182,212,0.18)] transition-all flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          {title}
        </span>
        <div className="w-10 h-10 rounded-xl bg-slate-800/80 border border-slate-700/80 flex items-center justify-center text-cyan-400">
          {icon || <Users className="w-5 h-5" />}
        </div>
      </div>

      <div className="mt-4 space-y-1">
        <div className="text-3xl sm:text-4xl font-extrabold font-mono text-white tracking-tight">
          {data}
        </div>
        <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1 border-t border-slate-800/60">
          <span>{sub || "Synchronized on Node"}</span>
          <span className="inline-flex items-center gap-0.5 text-emerald-400 font-medium">
            <ArrowUpRight className="w-3 h-3" />
            <span>Active</span>
          </span>
        </div>
      </div>
    </div>
  );
};

export default DashboardCard;
