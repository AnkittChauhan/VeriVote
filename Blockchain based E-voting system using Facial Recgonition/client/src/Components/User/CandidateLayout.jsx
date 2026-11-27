import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  Fingerprint,
  MapPin,
  ShieldCheck,
  Camera,
  Scan,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  ArrowRight,
} from "lucide-react";
import { stringToAv, stringToColor } from "../../Data/Methods";
import { serverLink, isFaceRecognitionEnable } from "../../Data/Variables";

const CandidateLayout = (props) => {
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const link = "/login";

  const handleDirectVote = () => {
    setErrorMsg("");
    const sendingData = {
      candidate_id: data?._id,
      candidate_username: props.username,
      election_id: props.id,
    };
    navigate(link, { state: { info: sendingData } });
  };

  const handleClick = async () => {
    setLoading(true);
    setErrorMsg("");

    if (isFaceRecognitionEnable) {
      setMsg("Accessing Biometric Optical Sensor...");
      try {
        const res = await axios.post(serverLink + "op");
        const userName = res.data;

        setMsg(`Facial Landmarks Matched: ${userName}`);

        const userRes = await axios.get(serverLink + "user/username/" + userName);
        const user = userRes.data[0];

        if (!user) {
          setErrorMsg(`Registered voter with username "${userName}" not found.`);
          setLoading(false);
          return;
        }

        const tmp = {
          candidate_id: data?._id,
          candidate_username: props.username,
          election_id: props.id,
          user_id: user._id,
          user_username: user.username,
        };

        // Brief delay so user sees biometric match confirmation
        setTimeout(() => {
          setMsg("");
          setLoading(false);
          navigate(link, { state: { info: tmp } });
        }, 1000);
      } catch (err) {
        console.error("Biometric detection error:", err);
        const errMessage =
          (typeof err.response?.data === "string"
            ? err.response?.data
            : err.response?.data?.message) ||
          "Camera access or facial recognition match failed. Please ensure camera access is authorized and lighting is adequate.";
        setErrorMsg(String(errMessage));
        setLoading(false);
      }
    } else {
      handleDirectVote();
    }
  };

  useEffect(() => {
    async function getData() {
      try {
        const res = await axios.get(serverLink + "candidate/" + props.username);
        setData(res.data);
      } catch (err) {
        console.error("Error loading candidate profile:", err);
      }
    }
    getData();
  }, [props.username]);

  const fullName = data ? `${data.firstName || ""} ${data.lastName || ""}`.trim() : props.username;
  const initials = data && data.firstName ? stringToAv(data.firstName, data.lastName) : props.username.slice(0, 2).toUpperCase();
  const avatarBg = data && data.firstName ? stringToColor(fullName) : "#06b6d4";

  return (
    <>
      {/* Biometric Scanner HUD Overlay */}
      {loading && (
        <div className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-xl flex items-center justify-center p-4 transition-all">
          <div className="relative w-full max-w-md p-8 rounded-3xl bg-slate-900 border-2 border-cyan-400 shadow-[0_0_50px_rgba(6,182,212,0.35)] flex flex-col items-center text-center space-y-6">
            {/* Top Scanning Header */}
            <div className="flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold bg-cyan-950 border border-cyan-400 text-cyan-300">
              <Camera className="w-4 h-4 animate-pulse text-cyan-400" />
              <span>Biometric AI Verification Active</span>
            </div>

            {/* Futuristic Facial Reticle Frame */}
            <div className="relative w-56 h-56 rounded-2xl border-2 border-dashed border-cyan-400/60 bg-slate-950 flex items-center justify-center overflow-hidden">
              {/* Corner Targeting Brackets */}
              <div className="absolute top-2 left-2 w-5 h-5 border-t-2 border-l-2 border-cyan-400" />
              <div className="absolute top-2 right-2 w-5 h-5 border-t-2 border-r-2 border-cyan-400" />
              <div className="absolute bottom-2 left-2 w-5 h-5 border-b-2 border-l-2 border-cyan-400" />
              <div className="absolute bottom-2 right-2 w-5 h-5 border-b-2 border-r-2 border-cyan-400" />

              {/* Animated Laser Sweep Beam */}
              <div className="animate-laser absolute left-0 right-0 h-1.5 bg-cyan-400 shadow-[0_0_20px_#22d3ee]" />

              {/* Central Biometric Scan Target */}
              <div className="flex flex-col items-center justify-center space-y-2">
                <Scan className="w-16 h-16 text-cyan-400 animate-pulse" />
                <span className="text-xs font-mono uppercase tracking-wider text-cyan-300 font-bold">
                  Targeting Face
                </span>
              </div>
            </div>

            {/* Readout Status & Instruction */}
            <div className="space-y-2">
              <div className="flex items-center justify-center gap-2 text-base font-bold text-white">
                <RefreshCw className="w-5 h-5 text-cyan-400 animate-spin" />
                <span>{msg || "Analyzing Facial Landmarks..."}</span>
              </div>
              <p className="text-xs text-slate-300 max-w-xs font-normal">
                Look directly into your webcam. The OpenCV + Dlib model is computing 128-d facial embeddings.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Error Feedback Banner */}
      {errorMsg && (
        <div className="fixed bottom-6 right-6 z-50 max-w-lg p-5 rounded-2xl bg-rose-950/95 backdrop-blur-md border border-rose-500/60 text-rose-100 text-xs shadow-2xl flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
          <div className="space-y-2 flex-1">
            <div className="font-bold text-white text-sm">Authentication Notice</div>
            <div className="text-rose-200 leading-relaxed">{errorMsg}</div>
            <div className="pt-2 flex items-center gap-2">
              <button
                type="button"
                onClick={handleDirectVote}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold text-xs transition-all cursor-pointer shadow-lg shadow-cyan-400/20"
              >
                <span>Proceed with Direct Voter Verification</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setErrorMsg("")}
            className="ml-auto text-rose-400 hover:text-white font-bold p-1 cursor-pointer"
          >
            ×
          </button>
        </div>
      )}

      {/* Candidate Card */}
      <div className="rounded-2xl p-6 border border-slate-750 bg-slate-900 hover:border-cyan-400/60 hover:shadow-[0_12px_30px_-10px_rgba(6,182,212,0.25)] shadow-xl transition-all duration-300 flex flex-col justify-between group">
        <div className="space-y-5">
          {/* Avatar Section */}
          <div className="flex flex-col items-center text-center space-y-3 pt-2">
            <div className="relative">
              <div
                className="w-24 h-24 rounded-2xl flex items-center justify-center text-3xl font-extrabold font-mono text-white shadow-xl border-2 border-white/30"
                style={{ backgroundColor: avatarBg }}
              >
                {initials}
              </div>
              <div className="absolute -bottom-1 -right-1 p-1 rounded-full bg-slate-950 border border-slate-700 text-cyan-400 shadow-md">
                <ShieldCheck className="w-4 h-4" />
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors tracking-tight">
                {fullName}
              </h3>
              <span className="text-xs font-mono text-cyan-400 font-semibold">
                @{props.username}
              </span>
            </div>
          </div>

          {/* Details Section */}
          <div className="pt-3 border-t border-slate-800 space-y-2.5 text-xs">
            <div className="flex items-center justify-between text-slate-300">
              <span className="flex items-center gap-1.5 font-medium">
                <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                <span>Jurisdiction:</span>
              </span>
              <span className="text-white font-semibold">
                {data?.location || "General Constituency"}
              </span>
            </div>

            <div className="flex items-center justify-between text-slate-300">
              <span className="flex items-center gap-1.5 font-medium">
                <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" />
                <span>Eligibility Status:</span>
              </span>
              <span className="text-emerald-400 font-bold inline-flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Verified Candidate
              </span>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-6 mt-4 border-t border-slate-800 space-y-2.5">
          <button
            type="button"
            onClick={handleClick}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs font-bold bg-cyan-400 hover:bg-cyan-300 text-slate-950 shadow-lg shadow-cyan-400/25 hover:-translate-y-0.5 transition-all cursor-pointer"
          >
            <Fingerprint className="w-4 h-4 text-slate-950" />
            <span>Cast Ballot for Candidate</span>
            <ArrowRight className="w-4 h-4 ml-auto text-slate-950" />
          </button>

          <button
            type="button"
            onClick={handleDirectVote}
            className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-slate-400 hover:text-cyan-300 hover:bg-slate-800/60 transition-colors cursor-pointer"
          >
            <span>Or vote via Direct Password Verification</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </>
  );
};

export default CandidateLayout;
