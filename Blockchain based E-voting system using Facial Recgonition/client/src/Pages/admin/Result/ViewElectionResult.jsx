import React from "react";
import { useLocation, Link } from "react-router-dom";
import { ArrowLeft, Trophy, Award, Users } from "lucide-react";
import Candidate from "../../../Components/Admin/Candidate";
import ContentHeader from "../../../Components/ContentHeader";

const ViewElectionResult = () => {
  const location = useLocation();
  const data = location.state?.info;

  if (!data) {
    return (
      <div className="admin__content space-y-6 py-12">
        <ContentHeader />
        <div className="max-w-md mx-auto p-8 rounded-3xl bg-slate-900 border border-slate-750 text-center space-y-4">
          <Award className="w-10 h-10 text-purple-400 mx-auto" />
          <h2 className="text-xl font-bold text-white">No Election Data Found</h2>
          <p className="text-xs text-slate-300">
            Please return to the results directory to select an election audit.
          </p>
          <Link
            to="/admin/result"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-cyan-400 text-slate-950"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Results</span>
          </Link>
        </div>
      </div>
    );
  }

  const votes = data.vote || [];
  const totalVotes = votes.reduce((acc, curr) => acc + (Number(curr) || 0), 0);
  const maxVote = votes.length > 0 ? Math.max(...votes) : 0;
  const winnerIndex = maxVote > 0 ? votes.indexOf(maxVote) : -1;
  const winnerName = winnerIndex !== -1 ? data.candidates[winnerIndex] : null;

  return (
    <div className="admin__content space-y-8">
      <ContentHeader />

      {/* Back Link */}
      <div>
        <Link
          to="/admin/result"
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-300 hover:text-cyan-400 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Published Results</span>
        </Link>
      </div>

      {/* Overview Banner */}
      <div className="rounded-3xl bg-slate-900 border-2 border-slate-750 p-8 relative overflow-hidden shadow-2xl">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-purple-500/20 text-purple-300 border border-purple-400/50">
                <Award className="w-3.5 h-3.5" />
                Audit Finalized
              </span>
              <span className="px-2.5 py-1 rounded-full text-xs font-mono bg-slate-800 border border-slate-700 text-slate-300">
                Ledger ID: {data._id ? String(data._id).slice(-8) : "EVM"}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Tally for {data.name}
            </h1>
            <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
              Official on-chain ballot distribution. Audited via Ethereum transaction event logs.
            </p>
          </div>

          {/* Turnout & Winner Badges */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-750">
              <div className="text-xs text-slate-400">Total Valid Ballots</div>
              <div className="text-2xl font-extrabold text-white font-mono">
                {totalVotes} <span className="text-xs font-sans text-slate-400">Votes</span>
              </div>
            </div>

            {winnerName && (
              <div className="p-4 rounded-2xl bg-amber-500/20 border-2 border-amber-400/60">
                <div className="text-xs text-amber-400 flex items-center gap-1 font-bold">
                  <Trophy className="w-3.5 h-3.5" />
                  Leading Candidate
                </div>
                <div className="text-xl font-extrabold text-white">
                  {winnerName}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Candidate Breakdown */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
          <Users className="w-5 h-5 text-cyan-400" />
          <span>Candidate Vote Tally Breakdown</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.candidates != null &&
            data.candidates.map((item, index) => {
              const voteCount = Number(data.vote[index]) || 0;
              const isWinner = winnerIndex === index && maxVote > 0;
              return (
                <Candidate
                  key={index}
                  username={item}
                  index={index}
                  id={data._id}
                  vote={voteCount}
                  totalVotes={totalVotes}
                  isWinner={isWinner}
                />
              );
            })}
        </div>
      </div>
    </div>
  );
};

export default ViewElectionResult;
