import React, { useState, useEffect } from "react";
import axios from "axios";
import { serverLink } from "../../Data/Variables";
import { Check, Users, Sparkles } from "lucide-react";

export default function InputTags(props) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getData() {
      try {
        const users = await axios.get(serverLink + "candidates");
        setData(users.data || []);
      } catch (e) {
        console.error("Error fetching candidates in InputTags:", e);
      } finally {
        setLoading(false);
      }
    }
    getData();
  }, []);

  const selectedList = Array.isArray(props.candidates) ? props.candidates : [];

  const handleToggle = (username) => {
    if (props.readOnly) return;
    let nextList;
    if (selectedList.includes(username)) {
      nextList = selectedList.filter((item) => item !== username);
    } else {
      nextList = [...selectedList, username];
    }
    if (props.setCandidates) {
      props.setCandidates(nextList);
    }
  };

  return (
    <div className="space-y-2 w-full">
      <div className="flex items-center justify-between">
        <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
          Nominated Candidates
        </label>
        <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded-md bg-slate-800 border border-slate-700 text-cyan-400">
          {selectedList.length} Selected
        </span>
      </div>

      {loading ? (
        <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 text-slate-400 text-xs font-mono">
          Loading candidates from registry...
        </div>
      ) : data.length === 0 ? (
        <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 text-slate-400 text-xs">
          No candidates registered yet. Please add candidates first in Candidate Profiles.
        </div>
      ) : (
        <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-700/80 flex flex-wrap gap-2 min-h-[48px] items-center">
          {data.map((candidate) => {
            const isSelected = selectedList.includes(candidate.username);
            return (
              <button
                key={candidate._id || candidate.username}
                type="button"
                disabled={props.readOnly}
                onClick={() => handleToggle(candidate.username)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? "bg-cyan-500/20 text-cyan-300 border border-cyan-400/60 font-bold shadow-[0_0_12px_rgba(6,182,212,0.2)]"
                    : "bg-slate-800/80 text-slate-300 border border-slate-700 hover:border-slate-500 hover:text-white"
                } ${props.readOnly ? "cursor-default opacity-85" : ""}`}
              >
                {isSelected && <Check className="w-3.5 h-3.5 text-cyan-400" />}
                <span>{candidate.firstName ? `${candidate.firstName} ${candidate.lastName}` : candidate.username}</span>
                <span className="text-[10px] font-mono text-slate-400">({candidate.username})</span>
              </button>
            );
          })}
        </div>
      )}
      {!props.readOnly && (
        <p className="text-[11px] text-slate-400">
          Click on candidates to toggle their ballot nomination.
        </p>
      )}
    </div>
  );
}
