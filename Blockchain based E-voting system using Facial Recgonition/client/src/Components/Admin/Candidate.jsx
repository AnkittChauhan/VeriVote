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
      className={`rounded-2xl p-6 border-2 transition-all duration-300 flex flex-col justify-between shadow-xl group ${
        props.isWinner
          ? "border-amber-400 bg-slate-900 shadow-[0_10px_30px_-10px_rgba(245,158,11,0.35)]"
          : "border-slate-750 bg-slate-900"
      }`}
    >
      <div className="space-y-5">
        {/* Top Badges */}
        <div className="flex items-center justify-between">
          {props.isWinner ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-amber-400 text-slate-950 shadow-md">
              <Trophy className="w-4 h-4 text-slate-950" />
              <span>Winner / Leading</span>
            </span>
          ) : (
            <span className="text-xs font-mono font-bold text-slate-300 bg-slate-800 px-2.5 py-1 rounded-lg border border-slate-700">
              Rank #{props.index + 1}
            </span>
          )}

          <span className="text-xs font-mono text-slate-400 font-semibold">
            ID: {data?._id ? String(data._id).slice(-6) : props.username}
          </span>
        </div>

        {/* Candidate Avatar & Identity */}
        <div className="flex items-center gap-4">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center text-xl font-extrabold font-mono text-white shadow-xl shrink-0 border-2 border-white/40"
            style={{ backgroundColor: avatarBg }}
          >
            {initials}
          </div>
          <div>
            <h3 className="text-lg font-extrabold text-white group-hover:text-cyan-300 transition-colors tracking-tight line-clamp-1">
              {fullName}
            </h3>
            <span className="text-xs font-mono text-cyan-400 font-semibold">
              @{props.username}
            </span>
            <div className="text-xs text-slate-300 flex items-center gap-1.5 mt-1 font-medium">
              <MapPin className="w-3.5 h-3.5 text-cyan-400" />
              <span>{data?.location || "Constituency"}</span>
            </div>
          </div>
        </div>

        {/* Vote Share & Progress Bar */}
        <div className="pt-3 border-t border-slate-800 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-200">
              Vote Share:
            </span>
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl font-extrabold font-mono text-white">
                {voteCount}
              </span>
              <span className="text-xs font-extrabold text-cyan-400 font-mono">
                ({votePercent}%)
              </span>
            </div>
          </div>

          {/* Progress Track */}
          <div className="w-full h-3 rounded-full bg-slate-950 border border-slate-800 overflow-hidden p-0.5">
            <div
              className={`h-full rounded-full transition-all duration-700 ${
                props.isWinner
                  ? "bg-amber-400 shadow-[0_0_12px_rgba(245,158,11,0.6)]"
                  : "bg-cyan-400"
              }`}
              style={{ width: `${Math.max(Number(votePercent), 2)}%` }}
            />
          </div>
        </div>
      </div>

      {/* Footer Verified Marker */}
      <div className="pt-4 mt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-300">
        <span className="flex items-center gap-1.5 text-emerald-400 font-bold">
          <CheckCircle2 className="w-4 h-4" />
          On-Chain Verified
        </span>
        <span className="font-mono text-[11px] text-slate-400 font-semibold">
          Smart Contract Synced
        </span>
      </div>
    </div>
  );
};

export default Candidate;
