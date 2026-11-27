import React from "react";
import { useLocation, Link } from "react-router-dom";
import { ArrowLeft, Trophy, Award, Users, CheckCircle2, Layers } from "lucide-react";
import Candidate from "../Components/Admin/Candidate";

const ResultCandidate = () => {
  const location = useLocation();
  const data = location.state?.info;

  if (!data) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center mx-auto text-purple-400">
          <Award className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-white tracking-tight">
            No Election Result Selected
          </h2>
          <p className="text-xs text-slate-400">
            Please select an election from the results directory to view the on-chain audit.
          </p>
        </div>
        <Link
          to="/result"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-purple-600 hover:bg-purple-500 text-white"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Go to Results Directory</span>
        </Link>
      </div>
    );
  }

  const votes = data.vote || [];
  const totalVotes = votes.reduce((acc, curr) => acc + (Number(curr) || 0), 0);
  const maxVote = votes.length > 0 ? Math.max(...votes) : 0;

  // Identify winner(s)
  const winnerIndex = maxVote > 0 ? votes.indexOf(maxVote) : -1;
  const winnerName = winnerIndex !== -1 ? data.candidates[winnerIndex] : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Back Link */}
      <div className="mb-6">
        <Link
          to="/result"
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-purple-400 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Results</span>
        </Link>
      </div>

      {/* Overview Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-purple-950/30 to-slate-900 border border-slate-800 p-8 relative overflow-hidden shadow-2xl mb-10">
        <div className="absolute top-0 right-0 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-purple-500/15 text-purple-400 border border-purple-500/30">
                <Award className="w-3.5 h-3.5" />
                Audit Finalized
              </span>
              <span className="px-2.5 py-1 rounded-full text-xs font-mono bg-slate-800 border border-slate-700 text-slate-300">
                Ledger ID: {data._id ? String(data._id).slice(-8) : "EVM"}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Audit for {data.name}
            </h1>
            <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
              Official candidate vote distribution. Each vote corresponds to an on-chain smart
              contract event verified with Ethereum consensus.
            </p>
          </div>

          {/* Winner & Turnout Highlights */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 backdrop-blur-md">
              <div className="text-xs text-slate-400">Total Valid Ballots</div>
              <div className="text-2xl font-extrabold text-white font-mono">
                {totalVotes} <span className="text-xs font-sans text-slate-400">Votes</span>
              </div>
            </div>

            {winnerName && (
              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 backdrop-blur-md">
                <div className="text-xs text-amber-400 flex items-center gap-1 font-semibold">
                  <Trophy className="w-3.5 h-3.5" />
                  Leading Candidate
                </div>
                <div className="text-xl font-bold text-white">
                  {winnerName}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Candidate Breakdown Grid */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
          <Users className="w-5 h-5 text-purple-400" />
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

export default ResultCandidate;
