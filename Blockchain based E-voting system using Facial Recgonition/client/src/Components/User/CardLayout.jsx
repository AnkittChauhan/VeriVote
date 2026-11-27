import React from "react";
import { Link } from "react-router-dom";
import { Vote, Users, ArrowRight, Award, ShieldCheck, CheckCircle2 } from "lucide-react";

export default function CardLayout(props) {
  const link = "" + props.link;
  const isResult = Boolean(props.info);
  const candidates = props.candidates || [];

  return (
    <div className="glass-card rounded-2xl p-6 border border-slate-800/80 bg-slate-900/60 hover:border-cyan-500/40 hover:shadow-[0_12px_30px_-10px_rgba(6,182,212,0.2)] transition-all duration-300 flex flex-col justify-between group">
      <div className="space-y-4">
        {/* Top Badges */}
        <div className="flex items-center justify-between">
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold ${
              isResult
                ? "bg-purple-500/10 text-purple-400 border border-purple-500/30"
                : "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30"
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                isResult ? "bg-purple-400" : "bg-emerald-400 animate-pulse"
              }`}
            ></span>
            {isResult ? "Results Finalized" : "Voting Active"}
          </span>

          <span className="text-[10px] font-mono text-slate-400">
            ID: {props.election ? String(props.election).slice(-6) : "EVM"}
          </span>
        </div>

        {/* Election Title */}
        <div>
          <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors tracking-tight line-clamp-1">
            {props.title}
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Sovereign electronic ballot authenticated via AI face matching.
          </p>
        </div>

        {/* Candidate Count & Preview */}
        <div className="pt-2 border-t border-slate-800/80 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-300">
            <span className="flex items-center gap-1.5 font-medium">
              <Users className="w-3.5 h-3.5 text-cyan-400" />
              <span>Candidates Nominated</span>
            </span>
            <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded bg-slate-800 text-slate-200">
              {candidates.length}
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {candidates.slice(0, 3).map((item, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] bg-slate-800/80 border border-slate-700/60 text-slate-300"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/80"></span>
                {item}
              </span>
            ))}
            {candidates.length > 3 && (
              <span className="text-[10px] text-slate-400 self-center pl-1">
                +{candidates.length - 3} more
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Action Button */}
      <div className="pt-6 mt-4 border-t border-slate-800/60">
        <Link
          to={link}
          state={{ info: props.info }}
          className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all ${
            isResult
              ? "bg-purple-600/20 hover:bg-purple-600 text-purple-300 hover:text-white border border-purple-500/30"
              : "bg-cyan-500/15 hover:bg-gradient-to-r hover:from-cyan-500 hover:to-indigo-600 text-cyan-300 hover:text-white border border-cyan-500/30 shadow-sm"
          }`}
        >
          {isResult ? (
            <>
              <Award className="w-3.5 h-3.5" />
              <span>View Audit & Results</span>
            </>
          ) : (
            <>
              <Vote className="w-3.5 h-3.5" />
              <span>Enter Voting Booth</span>
            </>
          )}
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
}
