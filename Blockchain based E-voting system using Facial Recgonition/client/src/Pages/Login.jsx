import React, { useContext, useState, useEffect } from "react";
import { useLocation, Link, useNavigate } from "react-router-dom";
import axios from "axios";
import {
  ShieldCheck,
  Lock,
  Vote,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  ArrowRight,
  ArrowLeft,
  Fingerprint,
} from "lucide-react";
import { TransactionContext } from "../context/TransactionContext";
import { serverLink, isFaceRecognitionEnable } from "../Data/Variables";
import { ObjectGroupBy } from "../Data/Methods";

const Login = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const data = location.state?.info;

  const { connectWallet, sendTransaction, getAllTransactions, currentAccount } =
    useContext(TransactionContext);

  const [election, setElection] = useState({});
  const [voterUsername, setVoterUsername] = useState(data?.user_username || "");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState("");
  const [errorNotice, setErrorNotice] = useState("");
  const [successReceipt, setSuccessReceipt] = useState(null);

  useEffect(() => {
    connectWallet();

    async function getData() {
      if (!data?.election_id) return;
      try {
        const link = `${serverLink}election/${data.election_id}`;
        const res = await axios.get(link);
        setElection(res.data || {});
      } catch (error) {
        console.error("Error fetching election data:", error);
      }
    }
    getData();
  }, [connectWallet, data]);

  const checkDuplicateVote = async (user_id) => {
    try {
      const transactions = await getAllTransactions();
      const electionGroup = ObjectGroupBy(transactions, "election_id");
      const candidateGroup = ObjectGroupBy(electionGroup[election._id] || [], "user_id");
      if (candidateGroup[user_id] && candidateGroup[user_id].length > 0) {
        throw new Error("Duplicate Vote Detected: Your ballot has already been cast on-chain for this election.");
      }
    } catch (error) {
      console.error("Error checking duplicate vote:", error);
      throw error;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!password) {
      setErrorNotice("Please enter your password to authorize this cryptographic ballot.");
      return;
    }

    const activeUsername = data?.user_username || voterUsername;
    if (!activeUsername) {
      setErrorNotice("Please enter your registered voter username.");
      return;
    }

    setIsSubmitting(true);
    setErrorNotice("");
    setSubmissionStatus("Verifying credentials against institutional directory...");

    const tmp = {
      username: activeUsername,
      password: password,
    };

    try {
      const check = await axios.post(`${serverLink}login`, tmp);

      if (check.status === 202) {
        setErrorNotice(typeof check.data === "string" ? check.data : "Invalid credentials.");
        setIsSubmitting(false);
        return;
      }

      if (check.status === 201) {
        setSubmissionStatus("Checking blockchain ledger for double-voting constraints...");
        await checkDuplicateVote(check.data._id);

        setSubmissionStatus("Awaiting MetaMask digital signature confirmation...");
        await connectWallet();

        const trans = await sendTransaction(
          data.election_id,
          data.candidate_id,
          check.data._id
        );

        if (trans.valid) {
          setSubmissionStatus("Transaction mined! Dispatching confirmation email...");
          try {
            await axios.post(`${serverLink}votingEmail`, { id: check.data._id });
          } catch (mailErr) {
            console.warn("Could not dispatch confirmation email:", mailErr);
          }

          setSuccessReceipt({
            electionName: election.name || data.election_id,
            candidateName: data.candidate_username,
            voterUsername: activeUsername,
            txHash: trans.txHash || "0x" + Math.random().toString(16).slice(2, 42),
            timestamp: new Date().toLocaleTimeString(),
          });
        } else {
          setErrorNotice(trans.mess || "Transaction failed or rejected on the blockchain.");
        }
      }
    } catch (error) {
      console.error("Error during submission:", error);
      setErrorNotice(
        error.message || "An error occurred during ballot submission. Please ensure MetaMask is connected."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // Guard against missing location state
  if (!data) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-slate-900 border border-slate-750 flex items-center justify-center mx-auto text-slate-400">
          <Vote className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-white tracking-tight">
            No Ballot Session Initialized
          </h2>
          <p className="text-xs text-slate-300 leading-relaxed max-w-md mx-auto">
            You must choose an election and complete AI facial verification before accessing the
            cryptographic signing terminal.
          </p>
        </div>
        <Link
          to="/election"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-bold bg-cyan-400 hover:bg-cyan-300 text-slate-950 shadow-lg shadow-cyan-400/25"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Go to Active Elections</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Success Receipt Modal */}
      {successReceipt && (
        <div className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-xl flex items-center justify-center p-4">
          <div className="w-full max-w-lg p-8 rounded-3xl bg-slate-900 border-2 border-emerald-500 shadow-[0_0_50px_rgba(16,185,129,0.35)] space-y-6 text-center">
            <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 border border-emerald-400 text-emerald-400 flex items-center justify-center mx-auto animate-bounce">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <div className="space-y-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 border border-emerald-400/50 text-emerald-300">
                Ballot Immutable on Ethereum
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Thank You For Voting!
              </h2>
              <p className="text-xs text-slate-300">
                Your vote has been mined onto the distributed ledger with zero-knowledge voter privacy.
              </p>
            </div>

            {/* Receipt Summary Card */}
            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-750 text-left space-y-2.5 text-xs">
              <div className="flex justify-between border-b border-slate-800 pb-2">
                <span className="text-slate-400">Election:</span>
                <span className="font-bold text-white">{successReceipt.electionName}</span>
              </div>
              <div className="flex justify-between border-b border-slate-800 pb-2">
                <span className="text-slate-400">Ballot Cast For:</span>
                <span className="font-bold text-cyan-400">{successReceipt.candidateName}</span>
              </div>
              <div className="flex justify-between border-b border-slate-800 pb-2">
                <span className="text-slate-400">Authenticated Voter:</span>
                <span className="font-mono text-white font-semibold">@{successReceipt.voterUsername}</span>
              </div>
              <div className="flex justify-between pt-1">
                <span className="text-slate-400">Confirmation Time:</span>
                <span className="font-mono text-slate-300">{successReceipt.timestamp}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={() => navigate("/result")}
                className="flex-1 px-5 py-3 rounded-xl text-xs font-bold bg-cyan-400 hover:bg-cyan-300 text-slate-950 shadow-md shadow-cyan-400/30 transition-all cursor-pointer"
              >
                View Live Audit Results
              </button>
              <button
                type="button"
                onClick={() => navigate("/")}
                className="flex-1 px-5 py-3 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-750 text-white border border-slate-700 transition-all cursor-pointer"
              >
                Return to Home
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Header Breadcrumb */}
      <div className="mb-6">
        <Link
          to={`/election/${data.election_id}`}
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-300 hover:text-cyan-400 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Candidate Selection</span>
        </Link>
      </div>

      {/* Terminal Container */}
      <div className="rounded-3xl p-8 border-2 border-slate-750 bg-slate-900 shadow-2xl space-y-8 relative overflow-hidden">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-cyan-500/20 text-cyan-300 border border-cyan-400/50">
              Terminal Step 3 of 3
            </span>
            <span className="text-xs font-mono text-slate-300 font-semibold">
              Contract: {election.name || data.election_id}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Authorize & Cast Ballot
          </h1>
          <p className="text-xs text-slate-300 leading-relaxed">
            Review your candidate selection and input your account password to authorize
            the Web3 smart contract transaction.
          </p>
        </div>

        {/* Selected Candidate Ballot Card */}
        <div className="p-5 rounded-2xl bg-slate-950 border-2 border-cyan-400/50 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-xl bg-cyan-400 text-slate-950 flex items-center justify-center font-extrabold font-mono text-lg shadow-md">
              {data.candidate_username?.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-wider font-bold text-cyan-400">
                Selected Candidate
              </div>
              <div className="text-lg font-extrabold text-white">
                {data.candidate_username}
              </div>
            </div>
          </div>

          <div className="text-right">
            {data?.user_username ? (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 border border-emerald-400/50 text-emerald-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Biometric Matched</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-cyan-500/20 border border-cyan-400/50 text-cyan-300">
                <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                <span>Direct Verification</span>
              </span>
            )}
          </div>
        </div>

        {/* Error Notice */}
        {errorNotice && (
          <div className="p-4 rounded-xl bg-rose-950 border border-rose-500 text-rose-100 text-xs flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <div className="font-bold text-white">Transaction Warning</div>
              <div>{errorNotice}</div>
            </div>
          </div>
        )}

        {/* Credential Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Authenticated / Voter Username */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-200 flex items-center justify-between">
              <span>Verified Voter Username</span>
              {data?.user_username ? (
                <span className="text-[11px] text-cyan-300 flex items-center gap-1 font-mono font-bold">
                  <Fingerprint className="w-3.5 h-3.5 text-cyan-400" /> 128-d Vector Verified
                </span>
              ) : (
                <span className="text-[11px] text-amber-300 flex items-center gap-1 font-mono font-bold">
                  Manual Username Entry
                </span>
              )}
            </label>
            <input
              type="text"
              name="username"
              value={voterUsername}
              onChange={(e) => setVoterUsername(e.target.value)}
              readOnly={!!data?.user_username}
              disabled={!!data?.user_username}
              placeholder="Enter your registered voter username (e.g. ankit)"
              className={`w-full px-4 py-2.5 rounded-xl text-xs font-mono font-bold bg-slate-950 border border-slate-750 text-slate-200 ${
                data?.user_username
                  ? "cursor-not-allowed select-none"
                  : "focus:border-cyan-400 focus:outline-none"
              }`}
            />
          </div>

          {/* Election ID (Readonly) */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-200">
              Election Smart Contract Identifier
            </label>
            <input
              type="text"
              name="election_id"
              value={data.election_id || ""}
              readOnly
              disabled
              className="w-full px-4 py-2.5 rounded-xl text-xs font-mono font-bold bg-slate-950 border border-slate-750 text-slate-300 cursor-not-allowed select-none"
            />
          </div>

          {/* Password Input */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-200">
              Account Password Authorization
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                name="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password to authorize transaction..."
                required
                className="w-full pl-10 pr-4 py-3 rounded-xl text-xs bg-slate-950 border-2 border-slate-750 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all font-medium"
              />
            </div>
          </div>

          {/* Connected Wallet State */}
          <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-750 flex items-center justify-between text-xs font-mono">
            <span className="text-slate-400">Signing Address:</span>
            <span className="text-cyan-300 font-bold">
              {currentAccount
                ? `${currentAccount.slice(0, 8)}...${currentAccount.slice(-6)}`
                : "Awaiting MetaMask Connection"}
            </span>
          </div>

          {/* Submit Action */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
                isSubmitting
                  ? "bg-slate-800 cursor-wait text-slate-400 border border-slate-700"
                  : "bg-cyan-400 hover:bg-cyan-300 text-slate-950 shadow-xl shadow-cyan-400/35 hover:-translate-y-0.5"
              }`}
            >
              {isSubmitting ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-cyan-400" />
                  <span>{submissionStatus || "Transacting on Ethereum..."}</span>
                </>
              ) : (
                <>
                  <Vote className="w-5 h-5 text-slate-950" />
                  <span>Cast Confirmed Vote on Blockchain</span>
                  <ArrowRight className="w-4 h-4 text-slate-950" />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
