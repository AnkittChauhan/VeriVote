import React, { useContext, useEffect, useState } from "react";
import { TransactionContext } from "../../../context/TransactionContext";
import ElectionResult from "../../../Components/Admin/ElectionResult";
import ContentHeader from "../../../Components/ContentHeader";
import { getResult } from "../../../Data/Methods";
import { Award, Sparkles, RefreshCw } from "lucide-react";

const ViewResult = () => {
  const { getAllTransactions } = useContext(TransactionContext);
  const [result, setResult] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchResults = async () => {
    setLoading(true);
    try {
      const transactions = await getAllTransactions();
      const ans = await getResult(transactions || []);
      setResult(ans || []);
    } catch (err) {
      console.error("Error loading admin results:", err);
      setResult([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResults();
    // eslint-disable-next-line
  }, []);

  return (
    <div className="admin__content space-y-8">
      <ContentHeader />

      {/* Header Banner */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-purple-500/20 border border-purple-400/50 text-purple-300">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Electoral Commission Audit</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Published Election Results
        </h1>
        <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
          Aggregated tallies computed directly from cryptographic event logs on the Ethereum blockchain.
        </p>
      </div>

      {/* Loading State */}
      {loading ? (
        <div className="py-20 flex flex-col items-center justify-center text-center space-y-4">
          <RefreshCw className="w-8 h-8 text-cyan-400 animate-spin" />
          <p className="text-xs font-mono text-slate-400">
            Querying smart contract ballot ledgers...
          </p>
        </div>
      ) : result.length === 0 ? (
        <div className="p-12 rounded-3xl bg-slate-900 border border-slate-750 text-center space-y-4 max-w-md mx-auto">
          <div className="w-12 h-12 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center mx-auto text-purple-400">
            <Award className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white">No Finalized Results Found</h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            There are currently no concluded elections with published tallies on the ledger.
          </p>
          <button
            type="button"
            onClick={fetchResults}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-750 text-white transition-colors cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Refresh Audit Ledger</span>
          </button>
        </div>
      ) : (
        /* Results Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {result.map((item, index) => (
            <ElectionResult
              key={index}
              index={index}
              title={item.name}
              candidates={item.candidates || []}
              info={item}
              link={item.name}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ViewResult;
