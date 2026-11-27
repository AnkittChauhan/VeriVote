import React, { useEffect, useState } from "react";
import axios from "axios";
import { Trophy, ShieldCheck, MapPin, CheckCircle2 } from "lucide-react";
import { stringToColor, stringToAv } from "../../Data/Methods";
import { serverLink } from "../../Data/Variables";

const Candidate = (props) => {
  const [data, setData] = useState(null);

  useEffect(() => {
    async function getData() {
      try {
        const res = await axios.get(serverLink + "candidate/" + props.username);
        setData(res.data);
      } catch (err) {
        console.error("Error loading candidate:", err);
      }
    }
    getData();
  }, [props.username]);

  const fullName = data ? `${data.firstName || ""} ${data.lastName || ""}`.trim() : props.username;
  const initials = data && data.firstName ? stringToAv(data.firstName, data.lastName) : props.username.slice(0, 2).toUpperCase();
  const avatarBg = data && data.firstName ? stringToColor(fullName) : "#8b5cf6";

  const totalVotes = props.totalVotes || 0;
  const voteCount = Number(props.vote) || 0;
  const votePercent = totalVotes > 0 ? ((voteCount / totalVotes) * 100).toFixed(1) : 0;

  return (
    <div
      className={`glass-card rounded-2xl p-6 border transition-all duration-300 flex flex-col justify-between group ${
        props.isWinner
          ? "border-amber-500/50 bg-gradient-to-b from-amber-500/10 via-slate-900/70 to-slate-900/90 shadow-[0_10px_30px_-10px_rgba(245,158,11,0.25)]"
          : "border-slate-800/80 bg-slate-900/60"
      }`}
    >
      <div className="space-y-5">
        {/* Top Badges */}
        <div className="flex items-center justify-between">
          {props.isWinner ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-400 border border-amber-500/40">
              <Trophy className="w-3.5 h-3.5 text-amber-400" />
              <span>Winner / Leading</span>
            </span>
          ) : (
            <span className="text-xs font-mono text-slate-400">
              Rank #{props.index + 1}
            </span>
          )}

          <span className="text-[10px] font-mono text-slate-400">
            ID: {data?._id ? String(data._id).slice(-6) : props.username}
          </span>
        </div>

        {/* Candidate Avatar & Identity */}
        <div className="flex items-center gap-4">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center text-xl font-bold font-mono text-white shadow-xl shrink-0 border border-white/20"
            style={{ backgroundColor: avatarBg }}
          >
            {initials}
          </div>
          <div>
            <h3 className="text-lg font-bold text-white group-hover:text-purple-400 transition-colors tracking-tight line-clamp-1">
              {fullName}
            </h3>
            <span className="text-xs font-mono text-slate-400">
              @{props.username}
            </span>
            <div className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5">
              <MapPin className="w-3 h-3 text-purple-400" />
              <span>{data?.location || "Constituency"}</span>
            </div>
          </div>
        </div>

        {/* Vote Share & Progress Bar */}
        <div className="pt-3 border-t border-slate-800/80 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-300">
              Vote Share:
            </span>
            <div className="flex items-baseline gap-1.5">
              <span className="text-xl font-extrabold font-mono text-white">
                {voteCount}
              </span>
              <span className="text-xs font-semibold text-purple-400 font-mono">
                ({votePercent}%)
              </span>
            </div>
          </div>

          {/* Progress Track */}
          <div className="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-700 ${
                props.isWinner
                  ? "bg-gradient-to-r from-amber-400 to-amber-500 shadow-[0_0_12px_rgba(245,158,11,0.5)]"
                  : "bg-gradient-to-r from-purple-500 to-indigo-500"
              }`}
              style={{ width: `${Math.max(Number(votePercent), 2)}%` }}
            />
          </div>
        </div>
      </div>

      {/* Footer Verified Marker */}
      <div className="pt-4 mt-4 border-t border-slate-800/60 flex items-center justify-between text-[11px] text-slate-400">
        <span className="flex items-center gap-1 text-emerald-400 font-medium">
          <CheckCircle2 className="w-3.5 h-3.5" />
          On-Chain Verified
        </span>
        <span className="font-mono text-[10px]">
          Smart Contract Synced
        </span>
      </div>
    </div>
  );
};

export default Candidate;
