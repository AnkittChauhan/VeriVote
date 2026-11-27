import React from "react";
import { Link } from "react-router-dom";
import { ShieldCheck, Cpu, Database, Activity, Lock, ExternalLink } from "lucide-react";

const Footer = () => {
  return (
    <footer className="mt-auto border-t border-slate-900 bg-slate-950 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Column 1: Brand & Overview */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500/20 via-indigo-500/20 to-purple-500/20 border border-cyan-500/30 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 text-cyan-400" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                VeriVote
              </span>
              <span className="px-2 py-0.5 text-[10px] font-semibold tracking-wider uppercase bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 rounded-full">
                Sovereign Ballot
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-md">
              A high-integrity decentralized electronic voting protocol combining real-time
              AI facial landmark recognition with Ethereum smart contract immutability.
              Guarantees one-person-one-vote through tamper-proof cryptographic proofs.
            </p>
            {/* Trust Badges */}
            <div className="flex flex-wrap gap-2 pt-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium bg-slate-900 border border-slate-800 text-slate-300">
                <Cpu className="w-3 h-3 text-cyan-400" />
                128-d Biometrics
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium bg-slate-900 border border-slate-800 text-slate-300">
                <ShieldCheck className="w-3 h-3 text-indigo-400" />
                Ethereum Smart Contract
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium bg-slate-900 border border-slate-800 text-slate-300">
                <Database className="w-3 h-3 text-emerald-400" />
                MongoDB Encrypted
              </span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-200">
              Voter Navigation
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/" className="hover:text-cyan-400 transition-colors">
                  Home Overview
                </Link>
              </li>
              <li>
                <Link to="/election" className="hover:text-cyan-400 transition-colors">
                  Active Elections
                </Link>
              </li>
              <li>
                <Link to="/result" className="hover:text-cyan-400 transition-colors">
                  Election Results
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-cyan-400 transition-colors">
                  Admin Command Center
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Security & Network Status */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-200">
              Network Status
            </h3>
            <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-850 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Node Status:</span>
                <span className="inline-flex items-center gap-1 text-emerald-400 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  Operational
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Consensus:</span>
                <span className="text-slate-200 font-mono">EVM / Proof-of-Authority</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Ledger Audit:</span>
                <span className="text-cyan-400 font-mono">Realtime</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-400">
          <p>
            © {new Date().getFullYear()} VeriVote Protocol. All cryptographic ballot records are immutable.
          </p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-slate-400 hover:text-slate-300 transition-colors">
              <Lock className="w-3 h-3 text-cyan-400" />
              End-to-End Cryptographic Integrity
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
