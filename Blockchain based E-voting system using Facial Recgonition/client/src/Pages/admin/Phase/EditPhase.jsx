import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import InputField from "../../../Components/Form/InputField";
import { serverLink, phases } from "../../../Data/Variables";
import ContentHeader from "../../../Components/ContentHeader";
import InputTags from "../../../Components/Form/InputTags";
import { Sliders, RefreshCw, AlertCircle, CheckCircle2 } from "lucide-react";

const EditPhase = () => {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const [candidates, setCandidates] = useState([]);
  const [currentPhase, setCurrentPhase] = useState("init");
  const [errorMsg, setErrorMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    async function getData() {
      try {
        let link = serverLink + "election/" + id;
        let res = await axios.get(link);
        let tmp = res.data;
        setData(tmp);
        setCandidates(tmp?.candidates || []);
        setCurrentPhase(tmp?.currentPhase || "init");
      } catch (err) {
        console.error("Error loading election for phase edit:", err);
      } finally {
        setLoading(false);
      }
    }
    getData();
  }, [id]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg("");

    const name = e.target.name?.value?.trim() || data.name;
    const newData = { name, currentPhase };

    setSubmitting(true);
    const link = serverLink + "phase/edit/" + data._id;

    axios
      .post(link, newData)
      .then((res) => {
        if (res.status === 201) {
          navigate("/admin/phase");
        } else {
          setErrorMsg("Failed to transition election phase.");
          setSubmitting(false);
        }
      })
      .catch((err) => {
        console.error("Phase update error:", err);
        setErrorMsg("Failed to transition election phase.");
        setSubmitting(false);
      });
  };

  const phaseMeta = {
    init: {
      label: "Initialization (Registration)",
      desc: "Voter biometric registration and candidate nomination are open. Voting booth is closed.",
      badge: "bg-amber-500/20 text-amber-300 border-amber-500/40",
    },
    voting: {
      label: "Voting Active (Live Booth)",
      desc: "Ballot casting is active. Voters authenticate via biometric scan and sign Ethereum transactions.",
      badge: "bg-emerald-500/20 text-emerald-300 border-emerald-500/40",
    },
    result: {
      label: "Result Finalized (Audit)",
      desc: "Election concluded. Smart contract ballot tallies are finalized and cryptographically auditable.",
      badge: "bg-purple-500/20 text-purple-300 border-purple-500/40",
    },
  };

  return (
    <div className="admin__content space-y-8">
      <ContentHeader />

      {/* Header Banner */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-cyan-500/20 border border-cyan-400/50 text-cyan-300">
          <Sliders className="w-3.5 h-3.5" />
          <span>Lifecycle Management Protocol</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Transition Election Phase
        </h1>
        <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
          Switch the state machine phase of the smart contract between voter registration, active ballot voting, and tally finalization.
        </p>
      </div>

      {loading ? (
        <div className="py-20 flex flex-col items-center justify-center space-y-3">
          <RefreshCw className="w-8 h-8 text-cyan-400 animate-spin" />
          <p className="text-xs font-mono text-slate-400">Loading election phase state...</p>
        </div>
      ) : data ? (
        <div className="rounded-2xl border border-slate-750 bg-slate-900/90 backdrop-blur-md p-6 sm:p-8 shadow-2xl max-w-3xl">
          <form onSubmit={handleSubmit} method="POST" className="space-y-6">
            {errorMsg && (
              <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/40 text-rose-300 text-xs flex items-center gap-2.5">
                <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <div className="space-y-6">
              <InputField
                label="Election Race Name"
                name="name"
                defaultValue={data.name}
                required
              />

              <InputTags
                setCandidates={setCandidates}
                candidates={candidates}
                readOnly={true}
              />

              {/* Phase Switcher Radio Cards */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
                  Select Target Election Phase <span className="text-cyan-400">*</span>
                </label>

                <div className="space-y-3">
                  {phases.map((phase) => {
                    const meta = phaseMeta[phase] || {
                      label: phase,
                      desc: "",
                      badge: "bg-slate-800 text-slate-300 border-slate-700",
                    };
                    const isSelected = currentPhase === phase;

                    return (
                      <div
                        key={phase}
                        onClick={() => setCurrentPhase(phase)}
                        className={`p-4 rounded-xl border transition-all duration-200 cursor-pointer flex items-start gap-4 ${
                          isSelected
                            ? "bg-slate-950/80 border-cyan-400/80 shadow-[0_0_15px_-5px_rgba(6,182,212,0.3)]"
                            : "bg-slate-950/40 border-slate-800 hover:border-slate-700 hover:bg-slate-950/60"
                        }`}
                      >
                        <div className="pt-0.5">
                          <div
                            className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                              isSelected
                                ? "border-cyan-400 bg-cyan-400/20"
                                : "border-slate-600 bg-transparent"
                            }`}
                          >
                            {isSelected && <div className="w-2 h-2 rounded-full bg-cyan-400"></div>}
                          </div>
                        </div>

                        <div className="space-y-1 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-white tracking-wide">
                              {meta.label}
                            </span>
                            <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${meta.badge}`}>
                              {phase.toUpperCase()}
                            </span>
                          </div>
                          <p className="text-xs text-slate-400 leading-relaxed">
                            {meta.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 flex items-center justify-end">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-bold bg-cyan-400 hover:bg-cyan-300 text-slate-950 transition-all duration-200 shadow-[0_0_20px_-5px_rgba(6,182,212,0.4)] cursor-pointer disabled:opacity-50"
              >
                <Sliders className="w-4 h-4" />
                <span>{submitting ? "Transitioning..." : "Update Phase State"}</span>
              </button>
            </div>
          </form>
        </div>
      ) : (
        <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800 text-center text-slate-400 text-xs">
          Election record not found.
        </div>
      )}
    </div>
  );
};

export default EditPhase;
