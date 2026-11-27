import React, { useEffect, useState } from "react";
import axios from "axios";
import { Vote, Search, Sparkles, AlertCircle, RefreshCw } from "lucide-react";
import CardLayout from "../Components/User/CardLayout";
import { serverLink } from "../Data/Variables";

const Election = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  const fetchElections = async () => {
    setLoading(true);
    try {
      const res = await axios.get(serverLink + "voting/elections");
      setData(res.data || []);
    } catch (err) {
      console.error("Error fetching elections:", err);
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchElections();
  }, []);

  const filteredElections = data.filter((item) =>
    item.name?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header Banner */}
      <div className="space-y-4 mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Decentralized Ballot Registry</span>
        </div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Active Elections
            </h1>
            <p className="text-sm text-slate-400 mt-1 max-w-xl">
              Select an active election below to enter the verified voting booth.
              Your identity will be authenticated via real-time facial biometrics.
            </p>
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Filter elections..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl text-xs bg-slate-900 border border-slate-800 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/30 transition-all"
            />
          </div>
        </div>
      </div>

      {/* Loading State */}
      {loading ? (
        <div className="py-20 flex flex-col items-center justify-center text-center space-y-4">
          <RefreshCw className="w-8 h-8 text-cyan-400 animate-spin" />
          <p className="text-xs font-mono text-slate-400">
            Querying active elections from blockchain registry...
          </p>
        </div>
      ) : filteredElections.length === 0 ? (
        /* Empty State */
        <div className="p-12 rounded-3xl bg-slate-900/40 border border-slate-800/80 text-center space-y-4 max-w-md mx-auto">
          <div className="w-12 h-12 rounded-2xl bg-slate-800/80 border border-slate-700/80 flex items-center justify-center mx-auto text-slate-400">
            <Vote className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white">No Elections Found</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            There are currently no active elections open for voting, or none matched your filter.
          </p>
          <button
            type="button"
            onClick={fetchElections}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Refresh Registry</span>
          </button>
        </div>
      ) : (
        /* Elections Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredElections.map((item, index) => (
            <CardLayout
              key={item._id || index}
              index={index}
              title={item.name}
              candidates={item.candidates || []}
              election={item._id}
              link={item._id}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Election;
