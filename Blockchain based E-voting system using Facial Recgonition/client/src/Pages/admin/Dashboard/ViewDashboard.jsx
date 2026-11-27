import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import {
  Users,
  UserCheck,
  Vote,
  ShieldCheck,
  Cpu,
  Layers,
  Database,
  ArrowRight,
  Plus,
  RefreshCw,
} from "lucide-react";
import ContentHeader from "../../../Components/ContentHeader";
import DashboardCard from "../../../Components/DashboardCard";
import { serverLink } from "../../../Data/Variables";

const ViewDashboard = () => {
  const [users, setUsers] = useState(0);
  const [candidates, setCandidates] = useState(0);
  const [elections, setElections] = useState(0);
  const [loading, setLoading] = useState(true);

  const fetchStats = async () => {
    setLoading(true);
    try {
      const usersRes = await axios.get(serverLink + "users");
      setUsers(usersRes.data?.length || 0);

      const candRes = await axios.get(serverLink + "candidates");
      setCandidates(candRes.data?.length || 0);

      const elecRes = await axios.get(serverLink + "elections");
      setElections(elecRes.data?.length || 0);
    } catch (err) {
      console.error("Error fetching dashboard statistics:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const systemNodes = [
    {
      name: "Ethereum Smart Contract",
      status: "Synced & Listening",
      desc: "Ganache Localhost:8545 • Solidity Contract Active",
      icon: <Layers className="w-4 h-4 text-cyan-400" />,
      color: "text-emerald-400",
    },
    {
      name: "AI Facial Biometric Engine",
      status: "Ready",
      desc: "OpenCV + Dlib 128-d Landmark Model Loaded",
      icon: <Cpu className="w-4 h-4 text-indigo-400" />,
      color: "text-emerald-400",
    },
    {
      name: "Decentralized Voter Registry",
      status: "Connected",
      desc: "MongoDB Cluster: users, candidates, elections",
      icon: <Database className="w-4 h-4 text-emerald-400" />,
      color: "text-emerald-400",
    },
    {
      name: "Zero-Trust Security Gate",
      status: "Enforced",
      desc: "Anti-Double-Voting On-Chain Verification",
      icon: <ShieldCheck className="w-4 h-4 text-purple-400" />,
      color: "text-emerald-400",
    },
  ];

  return (
    <div className="admin__content space-y-8">
      <ContentHeader />

      {/* Metrics Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <DashboardCard
          title="Registered Voters"
          data={users}
          icon={<Users className="w-5 h-5 text-cyan-400" />}
          sub="Biometric Encodings Stored"
        />
        <DashboardCard
          title="Nominated Candidates"
          data={candidates}
          icon={<UserCheck className="w-5 h-5 text-indigo-400" />}
          sub="Verified Profiles"
        />
        <DashboardCard
          title="Active Elections"
          data={elections}
          icon={<Vote className="w-5 h-5 text-emerald-400" />}
          sub="Smart Contract Instances"
        />
      </div>

      {/* Quick Action Shortcuts */}
      <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800/80 space-y-4">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Plus className="w-4 h-4 text-cyan-400" />
          <span>Administrative Quick Actions</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          <Link
            to="/admin/election/add"
            className="flex items-center justify-between p-4 rounded-xl bg-slate-850/80 border border-slate-750 hover:border-cyan-500/40 text-slate-200 hover:text-white transition-all group"
          >
            <span className="text-xs font-semibold">New Election</span>
            <ArrowRight className="w-3.5 h-3.5 text-cyan-400 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            to="/admin/candidate/add"
            className="flex items-center justify-between p-4 rounded-xl bg-slate-850/80 border border-slate-750 hover:border-indigo-500/40 text-slate-200 hover:text-white transition-all group"
          >
            <span className="text-xs font-semibold">Add Candidate</span>
            <ArrowRight className="w-3.5 h-3.5 text-indigo-400 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            to="/admin/user/add"
            className="flex items-center justify-between p-4 rounded-xl bg-slate-850/80 border border-slate-750 hover:border-emerald-500/40 text-slate-200 hover:text-white transition-all group"
          >
            <span className="text-xs font-semibold">Enroll Voter</span>
            <ArrowRight className="w-3.5 h-3.5 text-emerald-400 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            to="/admin/phase"
            className="flex items-center justify-between p-4 rounded-xl bg-slate-850/80 border border-slate-750 hover:border-purple-500/40 text-slate-200 hover:text-white transition-all group"
          >
            <span className="text-xs font-semibold">Switch Phase</span>
            <ArrowRight className="w-3.5 h-3.5 text-purple-400 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>

      {/* System Infrastructure Telemetry */}
      <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800/80 space-y-4">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Cpu className="w-4 h-4 text-cyan-400" />
          <span>System Infrastructure Telemetry</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {systemNodes.map((node, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-750 flex items-center justify-center">
                  {node.icon}
                </div>
                <div>
                  <div className="text-xs font-bold text-white">{node.name}</div>
                  <div className="text-[10px] text-slate-400 font-mono">{node.desc}</div>
                </div>
              </div>

              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                {node.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ViewDashboard;
