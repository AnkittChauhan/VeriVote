import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ShieldCheck,
  UserCheck,
  Vote,
  Layers,
  Lock,
  CheckCircle2,
  Cpu,
  Fingerprint,
  TrendingUp,
  Sparkles,
  Shield,
  Activity,
  Award,
} from "lucide-react";

export default function Home() {
  const workflowSteps = [
    {
      step: "01",
      title: "Biometric Facial Authentication",
      desc: "Live camera scan extracts 128-dimensional facial embeddings and matches them against encrypted biometric registrations to verify authentic human identity.",
      icon: <Fingerprint className="w-6 h-6 text-cyan-400" />,
      badge: "AI Biometrics",
      color: "from-cyan-500/20 to-cyan-500/0",
      border: "border-cyan-500/30",
    },
    {
      step: "02",
      title: "MetaMask Cryptographic Signing",
      desc: "Voter selects their candidate and digitally signs the transaction payload using their Web3 wallet, ensuring zero impersonation or proxy voting.",
      icon: <Lock className="w-6 h-6 text-indigo-400" />,
      badge: "EVM Web3",
      color: "from-indigo-500/20 to-indigo-500/0",
      border: "border-indigo-500/30",
    },
    {
      step: "03",
      title: "Immutable Blockchain Ballot",
      desc: "Smart contract executes on Ethereum, verifying single-vote constraints and immutably recording the ballot for public decentralized verification.",
      icon: <Layers className="w-6 h-6 text-emerald-400" />,
      badge: "Tamper-Proof",
      color: "from-emerald-500/20 to-emerald-500/0",
      border: "border-emerald-500/30",
    },
  ];

  const securityFeatures = [
    {
      title: "Anti-Spoofing AI Vision",
      desc: "Real-time landmark analysis eliminates photo, video, and screen replay attacks before accessing the ballot.",
      icon: <UserCheck className="w-5 h-5 text-cyan-400" />,
    },
    {
      title: "Decentralized Smart Contracts",
      desc: "Voting rules and candidate tallies are governed by Solidity bytecode deployed on Ethereum, not private servers.",
      icon: <ShieldCheck className="w-5 h-5 text-indigo-400" />,
    },
    {
      title: "Strict Single-Vote Enforcement",
      desc: "The smart contract validates voter ID and election ID uniqueness on-chain, rendering duplicate voting mathematically impossible.",
      icon: <CheckCircle2 className="w-5 h-5 text-emerald-400" />,
    },
    {
      title: "Zero-Trust Public Ledger",
      desc: "Anyone can verify the total vote count and block hashes on the network while preserving voter privacy.",
      icon: <Layers className="w-5 h-5 text-purple-400" />,
    },
  ];

  const metrics = [
    { label: "Ledger Integrity", value: "100%", sub: "Cryptographically Verified" },
    { label: "Facial Match Latency", value: "< 1.2s", sub: "Real-Time 128-d Vector" },
    { label: "Double-Vote Vulnerability", value: "0.0%", sub: "Smart Contract Enforced" },
    { label: "Auditing Model", value: "EVM On-Chain", sub: "Fully Transparent Tally" },
  ];

  return (
    <div className="relative overflow-hidden">
      {/* Background Cyber Ambient Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[500px] bg-gradient-to-b from-cyan-500/10 via-indigo-500/5 to-transparent blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/3 -left-48 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-2/3 -right-48 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 lg:pt-24 lg:pb-28">
        <div className="text-center max-w-3xl mx-auto space-y-6">
          {/* Trust Banner Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 shadow-[0_0_20px_-3px_rgba(6,182,212,0.3)] animate-pulse-slow">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Next-Generation Sovereign E-Voting Protocol</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight sm:leading-none">
            Democracy Meets{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Cryptographic Truth
            </span>{" "}
            & AI Biometrics
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
            Eliminating election fraud through high-precision facial landmark authentication
            combined with immutable, decentralized Ethereum smart contracts.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              to="/election"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 hover:from-cyan-400 hover:to-purple-500 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <Vote className="w-4 h-4" />
              <span>Explore Active Elections</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/result"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-sm text-slate-200 bg-slate-900/80 hover:bg-slate-800 border border-slate-750 hover:border-slate-600 hover:text-white transition-all cursor-pointer"
            >
              <Award className="w-4 h-4 text-cyan-400" />
              <span>Audit Election Results</span>
            </Link>
          </div>
        </div>

        {/* Live Metrics Grid */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {metrics.map((item, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-md flex flex-col items-center text-center space-y-1 hover:border-slate-700 transition-colors"
            >
              <span className="text-2xl sm:text-3xl font-extrabold font-mono text-cyan-400">
                {item.value}
              </span>
              <span className="text-xs font-semibold text-slate-200">
                {item.label}
              </span>
              <span className="text-[10px] text-slate-400">
                {item.sub}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 3-Step Voting Architecture */}
      <section className="py-20 border-y border-slate-900 bg-slate-950/60 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
              Zero-Trust Architecture
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-white">
              How VeriVote Guarantees Ballot Integrity
            </h2>
            <p className="text-sm text-slate-400">
              A frictionless 3-step verification protocol designed to prevent voter fraud,
              coercion, and ballot tampering.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {workflowSteps.map((card, index) => (
              <div
                key={index}
                className="relative rounded-2xl bg-slate-900/70 border border-slate-800/90 p-7 space-y-5 hover:border-slate-750 hover:-translate-y-1 transition-all duration-300 shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-slate-800/80 border border-slate-700/80 flex items-center justify-center">
                    {card.icon}
                  </div>
                  <span className="text-xs font-bold font-mono text-slate-400 tracking-wider">
                    PHASE {card.step}
                  </span>
                </div>

                <div className="space-y-2">
                  <span className="inline-block px-2.5 py-0.5 rounded text-[10px] font-semibold bg-slate-800 text-slate-300 border border-slate-700">
                    {card.badge}
                  </span>
                  <h3 className="text-lg font-bold text-white tracking-tight">
                    {card.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Security Triad Matrix */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md text-xs font-medium bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
              <Shield className="w-3.5 h-3.5" />
              <span>Cryptographic Governance</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-white">
              Institutional Trust Built into Every Single Transaction
            </h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              Traditional electronic voting systems rely on centralized databases vulnerable to
              administrator tampering and SQL manipulation. VeriVote separates authentication
              from tally storage, delegating consensus to an immutable distributed ledger.
            </p>

            <div className="pt-2">
              <Link
                to="/election"
                className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
              >
                <span>Enter Voting Booth to Test System</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {securityFeatures.map((feat, idx) => (
              <div
                key={idx}
                className="p-5 rounded-xl bg-slate-900/50 border border-slate-800/80 hover:border-slate-700 transition-all space-y-2.5"
              >
                <div className="w-9 h-9 rounded-lg bg-slate-800/60 border border-slate-700/60 flex items-center justify-center">
                  {feat.icon}
                </div>
                <h4 className="text-sm font-semibold text-white">
                  {feat.title}
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Call to Action Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 border border-slate-800 p-8 sm:p-12 text-center space-y-6 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
          <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Ready to Cast Your Sovereign Ballot?
          </h3>
          <p className="text-sm text-slate-300 max-w-xl mx-auto">
            Experience the fusion of biometric convenience and cryptographic certainty in active elections.
          </p>
          <div className="pt-2">
            <Link
              to="/election"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 shadow-lg shadow-cyan-500/25 transition-all"
            >
              <span>View Active Elections</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
