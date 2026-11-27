import React, { useContext, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ShieldCheck, Vote, Award, Wallet, Lock, Menu, X, CheckCircle2 } from "lucide-react";
import { TransactionContext } from "../../context/TransactionContext";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { currentAccount, connectWallet } = useContext(TransactionContext);

  const navLinks = [
    { title: "Home", link: "/" },
    { title: "Elections", link: "/election" },
    { title: "Results", link: "/result" },
  ];

  const isActive = (path) => {
    if (path === "/") {
      return location.pathname === "/";
    }
    return location.pathname.startsWith(path);
  };

  return (
    <nav className="sticky top-0 z-50 w-full backdrop-blur-xl bg-slate-950/95 border-b border-slate-800 shadow-xl shadow-black/30 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/15 border-2 border-cyan-400/60 flex items-center justify-center group-hover:border-cyan-300 group-hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all">
              <ShieldCheck className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform duration-300" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="text-xl font-extrabold tracking-tight text-white group-hover:text-cyan-300 transition-colors">
                  VeriVote
                </span>
                <span className="px-1.5 py-0.5 text-[9px] font-bold tracking-wider uppercase bg-cyan-500/20 text-cyan-300 border border-cyan-400/50 rounded">
                  Web3 AI
                </span>
              </div>
              <span className="text-[10px] text-slate-300 font-medium tracking-wide">
                Biometric Blockchain Ballot
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-1.5">
            {navLinks.map((item) => {
              const active = isActive(item.link);
              return (
                <Link
                  key={item.link}
                  to={item.link}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 ${
                    active
                      ? "bg-cyan-500/20 text-cyan-300 border border-cyan-400/60 shadow-md shadow-cyan-500/20"
                      : "text-slate-200 hover:text-white hover:bg-slate-800/90 border border-transparent"
                  }`}
                >
                  {item.title}
                </Link>
              );
            })}
          </div>

          {/* Web3 Wallet & Admin Gateway */}
          <div className="hidden md:flex items-center gap-3">
            {/* MetaMask Status Pill */}
            {currentAccount ? (
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-700 shadow-md">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                </span>
                <span className="text-xs font-mono text-white font-semibold">
                  {currentAccount.slice(0, 6)}...{currentAccount.slice(-4)}
                </span>
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              </div>
            ) : (
              <button
                type="button"
                onClick={connectWallet}
                className="flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold bg-cyan-400 hover:bg-cyan-300 text-slate-950 shadow-lg shadow-cyan-500/30 hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <Wallet className="w-4 h-4 text-slate-950" />
                <span>Connect Wallet</span>
              </button>
            )}

            {/* Admin Portal Shortcut */}
            <Link
              to="/admin"
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold text-slate-200 hover:text-white bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-slate-500 transition-all shadow-sm"
            >
              <Lock className="w-3.5 h-3.5 text-cyan-400" />
              <span>Admin Portal</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            {currentAccount && (
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900 border border-slate-700">
                <span className="relative flex h-2 w-2">
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-[11px] font-mono text-white font-semibold">
                  {currentAccount.slice(0, 4)}...{currentAccount.slice(-3)}
                </span>
              </div>
            )}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-200 hover:text-white bg-slate-900 border border-slate-700"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-800 bg-slate-950 px-4 pt-3 pb-5 space-y-2">
          {navLinks.map((item) => {
            const active = isActive(item.link);
            return (
              <Link
                key={item.link}
                to={item.link}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3.5 py-2.5 rounded-xl text-sm font-bold ${
                  active
                    ? "bg-cyan-500/20 text-cyan-300 border border-cyan-400/50"
                    : "text-slate-200 hover:text-white hover:bg-slate-900"
                }`}
              >
                {item.title}
              </Link>
            );
          })}

          <div className="pt-3 border-t border-slate-800 flex flex-col gap-2.5">
            {!currentAccount ? (
              <button
                type="button"
                onClick={() => {
                  connectWallet();
                  setMobileMenuOpen(false);
                }}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-cyan-400 hover:bg-cyan-300 text-slate-950 shadow-md shadow-cyan-500/30"
              >
                <Wallet className="w-4 h-4 text-slate-950" />
                <span>Connect MetaMask Wallet</span>
              </button>
            ) : (
              <div className="flex items-center justify-between px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-mono text-slate-200">
                <span className="text-slate-400 font-sans">Wallet:</span>
                <span className="text-white font-semibold">{currentAccount}</span>
              </div>
            )}

            <Link
              to="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold text-slate-200 bg-slate-900 border border-slate-700 hover:bg-slate-800"
            >
              <Lock className="w-3.5 h-3.5 text-cyan-400" />
              <span>Admin Gateway</span>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
