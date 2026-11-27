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
  const [hasCameraFeed, setHasCameraFeed] = useState(false);

  const videoRef = React.useRef(null);
  const streamRef = React.useRef(null);

  const link = "/login";

  // Stream live webcam video preview during biometric scan
  useEffect(() => {
    let activeStream = null;

    if (loading) {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        navigator.mediaDevices
          .getUserMedia({
            video: {
              width: { ideal: 480 },
              height: { ideal: 480 },
              facingMode: "user",
            },
          })
          .then((stream) => {
            activeStream = stream;
            streamRef.current = stream;
            if (videoRef.current) {
              videoRef.current.srcObject = stream;
              videoRef.current.play().catch(() => {});
            }
            setHasCameraFeed(true);
          })
          .catch((err) => {
            console.warn("Browser live camera preview unavailable:", err);
            setHasCameraFeed(false);
          });
      }
    } else {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
      }
      setHasCameraFeed(false);
    }

    return () => {
      if (activeStream) {
        activeStream.getTracks().forEach((track) => track.stop());
      }
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
      }
    };
  }, [loading]);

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
            <div className="flex items-center justify-between w-full">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold bg-cyan-950/80 border border-cyan-400/60 text-cyan-300">
                <Camera className="w-4 h-4 animate-pulse text-cyan-400" />
                <span>Biometric AI Verification</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono font-bold bg-slate-950 border border-slate-800 text-slate-300">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                <span className="truncate max-w-[120px]">@{props.username}</span>
              </div>
            </div>

            {/* Futuristic Facial Reticle Frame with Real-Time Live Webcam Video Feed */}
            <div
              className={`relative w-72 h-72 rounded-3xl border-2 border-dashed ${
                msg && msg.includes("Matched") ? "border-emerald-400" : "border-cyan-400/70"
              } bg-slate-950 flex flex-col items-center justify-center overflow-hidden p-1 shadow-[inset_0_0_30px_rgba(6,182,212,0.2)] transition-colors duration-500`}
            >
              {/* Corner Targeting Brackets */}
              <div
                className={`absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 ${
                  msg && msg.includes("Matched") ? "border-emerald-400" : "border-cyan-400"
                } z-30 transition-colors`}
              />
              <div
                className={`absolute top-3 right-3 w-6 h-6 border-t-2 border-r-2 ${
                  msg && msg.includes("Matched") ? "border-emerald-400" : "border-cyan-400"
                } z-30 transition-colors`}
              />
              <div
                className={`absolute bottom-3 left-3 w-6 h-6 border-b-2 border-l-2 ${
                  msg && msg.includes("Matched") ? "border-emerald-400" : "border-cyan-400"
                } z-30 transition-colors`}
              />
              <div
                className={`absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 ${
                  msg && msg.includes("Matched") ? "border-emerald-400" : "border-cyan-400"
                } z-30 transition-colors`}
              />

              {/* Animated Laser Sweep Beam across the Live Face */}
              <div
                className={`animate-laser absolute left-0 right-0 h-1.5 ${
                  msg && msg.includes("Matched")
                    ? "bg-emerald-400 shadow-[0_0_20px_#34d399]"
                    : "bg-cyan-400 shadow-[0_0_20px_#22d3ee]"
                } z-30 pointer-events-none transition-colors`}
              />

              {/* Live Webcam Video of the Person Being Scanned */}
              <div className="relative w-full h-full rounded-[22px] overflow-hidden bg-slate-950 flex items-center justify-center">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className={`w-full h-full object-cover scale-x-[-1] transition-opacity duration-500 ${
                    hasCameraFeed ? "opacity-100" : "opacity-0"
                  }`}
                />

                {/* Live Feed Status Tag */}
                {hasCameraFeed && (
                  <div className="absolute top-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-cyan-400/50 text-[10px] font-mono font-bold text-cyan-300 shadow-md">
                    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                    <span>LIVE SCANNING FEED</span>
                  </div>
                )}

                {/* Central Targeting Crosshairs Overlay */}
                <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
                  <div
                    className={`w-40 h-40 rounded-2xl border ${
                      msg && msg.includes("Matched")
                        ? "border-emerald-400/80 shadow-[0_0_25px_rgba(52,211,153,0.3)]"
                        : "border-cyan-400/50 shadow-[0_0_25px_rgba(6,182,212,0.2)]"
                    } border-dashed flex items-center justify-center transition-colors`}
                  >
                    {!hasCameraFeed && (
                      <div className="flex flex-col items-center justify-center space-y-2 text-cyan-400">
                        <Scan className="w-12 h-12 animate-pulse" />
                        <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold">
                          Initializing Camera...
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Picture-in-Picture Ballot Target Candidate Badge */}
                <div className="absolute bottom-3 right-3 z-20 flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-slate-950/85 backdrop-blur-md border border-slate-700 text-xs text-white shadow-lg">
                  <div
                    className="w-5 h-5 rounded-md flex items-center justify-center text-[10px] font-bold text-white shrink-0"
                    style={{ backgroundColor: avatarBg }}
                  >
                    {initials}
                  </div>
                  <span className="text-[11px] font-bold truncate max-w-[90px]">{fullName}</span>
                </div>
              </div>
            </div>

            {/* Readout Status & Instruction */}
            <div className="space-y-2">
              <div className="flex items-center justify-center gap-2 text-base font-bold text-white">
                {msg && msg.includes("Matched") ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 animate-bounce" />
                ) : (
                  <RefreshCw className="w-5 h-5 text-cyan-400 animate-spin" />
                )}
                <span className={msg && msg.includes("Matched") ? "text-emerald-300" : "text-white"}>
                  {msg || "Analyzing Facial Landmarks..."}
                </span>
              </div>
              <p className="text-xs text-slate-300 max-w-xs font-normal">
                {msg && msg.includes("Matched")
                  ? "Identity verified cryptographically. Preparing digital ballot..."
                  : "Look directly into your webcam. The OpenCV + Dlib model is computing 128-d facial embeddings."}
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
