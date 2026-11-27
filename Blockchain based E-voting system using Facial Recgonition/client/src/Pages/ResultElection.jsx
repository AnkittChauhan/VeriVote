import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { Award, Search, Sparkles, RefreshCw, Layers } from "lucide-react";
import CardLayout from "../Components/User/CardLayout";
import { serverLink } from "../Data/Variables";
import { getResult } from "../Data/Methods";
import { TransactionContext } from "../context/TransactionContext";

const ResultElection = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const { getAllTransactions } = useContext(TransactionContext);

  const fetchResults = async () => {
    setLoading(true);
    try {
      const res = await axios.get(serverLink + "result/elections");
      const users = res.data || [];
      const transactions = await getAllTransactions();
      const result = await getResult(transactions || []);

      const ans = [];
      users.forEach((item) => {
        for (let i = 0; i < result.length; i++) {
          if (result[i].name === item.name) {
            ans.push({
              ...item,
              vote: result[i].vote,
              candidates: result[i].candidates,
              info: result[i],
            });
            break;
          }
        }
      });
      setData(ans);
    } catch (err) {
      console.error("Error loading election results:", err);
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResults();
    // eslint-disable-next-line
  }, []);

  const filteredData = data.filter((item) =>
    item.name?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header Banner */}
      <div className="space-y-4 mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-purple-500/10 border border-purple-500/30 text-purple-400">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Public Ledger Verification</span>
        </div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Finalized Election Results
            </h1>
            <p className="text-sm text-slate-400 mt-1 max-w-xl">
              All tallies below are cryptographically aggregated directly from the Ethereum
              smart contract transaction logs, ensuring complete mathematical integrity.
            </p>
          </div>

          {/* Search Filter */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search results..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl text-xs bg-slate-900 border border-slate-800 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-purple-500/60 focus:ring-1 focus:ring-purple-500/30 transition-all"
            />
          </div>
        </div>
      </div>

      {/* Loading State */}
      {loading ? (
        <div className="py-20 flex flex-col items-center justify-center text-center space-y-4">
          <RefreshCw className="w-8 h-8 text-purple-400 animate-spin" />
          <p className="text-xs font-mono text-slate-400">
            Fetching on-chain ballot blocks from Ethereum provider...
          </p>
        </div>
      ) : filteredData.length === 0 ? (
        /* Empty State */
        <div className="p-12 rounded-3xl bg-slate-900/40 border border-slate-800/80 text-center space-y-4 max-w-md mx-auto">
          <div className="w-12 h-12 rounded-2xl bg-slate-800/80 border border-slate-700/80 flex items-center justify-center mx-auto text-purple-400">
            <Award className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white">No Finalized Results</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            There are currently no concluded elections with finalized result tallies published.
          </p>
          <button
            type="button"
            onClick={fetchResults}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Re-query Blockchain</span>
          </button>
        </div>
      ) : (
        /* Results Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredData.map((item, index) => (
            <CardLayout
              key={item._id || index}
              index={index}
              title={item.name}
              candidates={item.candidates || []}
              election={item._id}
              link={item.name}
              info={item.info}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ResultElection;
