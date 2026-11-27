import React from "react";
import { Link } from "react-router-dom";
import { Vote, Users, ArrowRight, Award, CheckCircle2 } from "lucide-react";

export default function CardLayout(props) {
  const link = "" + props.link;
  const isResult = Boolean(props.info);
  const candidates = props.candidates || [];

  return (
    <div className="rounded-2xl p-6 border border-slate-750 bg-slate-900 hover:border-cyan-400/60 hover:shadow-[0_12px_30px_-10px_rgba(6,182,212,0.25)] shadow-xl transition-all duration-300 flex flex-col justify-between group">
      <div className="space-y-4">
        {/* Top Badges */}
        <div className="flex items-center justify-between">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
              isResult
                ? "bg-purple-500/20 text-purple-300 border border-purple-400/50"
                : "bg-emerald-500/20 text-emerald-300 border border-emerald-400/50"
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                isResult ? "bg-purple-400" : "bg-emerald-400 animate-pulse"
              }`}
            ></span>
            {isResult ? "Results Finalized" : "Voting Active"}
          </span>

          <span className="text-[11px] font-mono text-slate-400 font-semibold">
            ID: {props.election ? String(props.election).slice(-6) : "EVM"}
          </span>
        </div>

        {/* Election Title */}
        <div>
          <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors tracking-tight line-clamp-1">
            {props.title}
          </h3>
          <p className="text-xs text-slate-300 mt-1">
            Sovereign electronic ballot authenticated via AI face matching.
          </p>
        </div>

        {/* Candidate Count & Preview */}
        <div className="pt-3 border-t border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-200">
            <span className="flex items-center gap-1.5 font-bold">
              <Users className="w-4 h-4 text-cyan-400" />
              <span>Candidates Nominated</span>
            </span>
            <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-lg bg-slate-800 border border-slate-700 text-cyan-300">
              {candidates.length}
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {candidates.slice(0, 3).map((item, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-800 border border-slate-700 text-slate-200"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                {item}
              </span>
            ))}
            {candidates.length > 3 && (
              <span className="text-xs text-slate-400 self-center pl-1 font-semibold">
                +{candidates.length - 3} more
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Action Button */}
      <div className="pt-6 mt-4 border-t border-slate-800">
        <Link
          to={link}
          state={{ info: props.info }}
          className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs font-bold transition-all shadow-md ${
            isResult
              ? "bg-purple-600 hover:bg-purple-500 text-white shadow-purple-600/30"
              : "bg-cyan-400 hover:bg-cyan-300 text-slate-950 shadow-cyan-400/30"
          }`}
        >
          {isResult ? (
            <>
              <Award className="w-4 h-4" />
              <span>View Audit & Results</span>
            </>
          ) : (
            <>
              <Vote className="w-4 h-4" />
              <span>Enter Voting Booth</span>
            </>
          )}
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
}
