import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { ArrowLeft, Vote, Sparkles, ShieldCheck, Users, CheckCircle } from "lucide-react";
import CandidateLayout from "../Components/User/CandidateLayout";
import { serverLink } from "../Data/Variables";

const ViewElection = () => {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getData() {
      setLoading(true);
      try {
        const link = serverLink + "election/" + id;
        const res = await axios.get(link);
        setData(res.data);
      } catch (err) {
        console.error("Error fetching election details:", err);
      } finally {
        setLoading(false);
      }
    }
    getData();
  }, [id]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Back Button */}
      <div className="mb-6">
        <Link
          to="/election"
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-cyan-400 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Elections</span>
        </Link>
      </div>

      {loading ? (
        <div className="py-20 text-center text-slate-400 font-mono text-xs">
          Loading voting booth...
        </div>
      ) : !data ? (
        <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800 text-center text-slate-400 text-sm">
          Election not found or no longer active.
        </div>
      ) : (
        <div className="space-y-10">
          {/* Election Banner Card */}
          <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950/30 to-slate-900 border border-slate-800 p-8 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                    Voting Booth Open
                  </span>
                  <span className="px-2.5 py-1 rounded-full text-xs font-mono bg-slate-800 border border-slate-700 text-slate-300">
                    ID: {data._id ? String(data._id).slice(-8) : id}
                  </span>
                </div>

                <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  {data.name}
                </h1>
                <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
                  Select your candidate below. You will be authenticated via AI facial recognition
                  before your ballot is cryptographically recorded on the Ethereum ledger.
                </p>
              </div>

              {/* Candidates Metric Badge */}
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-slate-900/80 border border-slate-800 backdrop-blur-md self-start md:self-auto">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-400">Total Nominated</div>
                  <div className="text-lg font-bold text-white font-mono">
                    {data.candidates?.length || 0} Candidates
                  </div>
                </div>
              </div>
            </div>

            {/* Voting Protocol Stepper Bar */}
            <div className="mt-8 pt-6 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div className="flex items-center gap-2.5 text-slate-300">
                <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 flex items-center justify-center font-bold text-[10px]">
                  1
                </span>
                <span>Select Candidate Below</span>
              </div>
              <div className="flex items-center gap-2.5 text-slate-300">
                <span className="w-6 h-6 rounded-full bg-indigo-500/20 text-indigo-400 border border-indigo-500/40 flex items-center justify-center font-bold text-[10px]">
                  2
                </span>
                <span>Camera AI Face Authentication</span>
              </div>
              <div className="flex items-center gap-2.5 text-slate-300">
                <span className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center font-bold text-[10px]">
                  3
                </span>
                <span>Sign Web3 Transaction</span>
              </div>
            </div>
          </div>

          {/* Candidates Grid */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
              <Vote className="w-5 h-5 text-cyan-400" />
              <span>Official Candidates Ballot</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {data.candidates != null &&
                data.candidates.map((item, index) => (
                  <CandidateLayout
                    key={index}
                    username={item}
                    index={index}
                    id={data._id}
                  />
                ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ViewElection;
