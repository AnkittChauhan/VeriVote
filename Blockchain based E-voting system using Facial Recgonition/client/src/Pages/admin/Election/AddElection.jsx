import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import ContentHeader from "../../../Components/ContentHeader";
import InputField from "../../../Components/Form/InputField";
import InputTags from "../../../Components/Form/InputTags";
import { serverLink } from "../../../Data/Variables";
import { Vote, Sparkles, AlertCircle } from "lucide-react";

const AddElection = () => {
  const navigate = useNavigate();
  const [candidates, setCandidates] = useState([]);
  const [errorMsg, setErrorMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg("");
    const name = e.target.name?.value?.trim();
    if (!name) {
      setErrorMsg("Election title cannot be empty.");
      return;
    }
    if (candidates.length === 0) {
      setErrorMsg("Please select at least one candidate for this election ballot.");
      return;
    }

    setSubmitting(true);
    const data = { name, candidates };

    axios
      .post(serverLink + "election/register", data)
      .then((res) => {
        if (res.status === 201) {
          navigate("/admin/election");
        } else {
          setErrorMsg(typeof res.data === "string" ? res.data : "Failed to create election.");
          setSubmitting(false);
        }
      })
      .catch((err) => {
        console.error("Election creation error:", err);
        const msg =
          (typeof err.response?.data === "string"
            ? err.response?.data
            : err.response?.data?.message) ||
          "Network error or backend server unavailable. Please try again.";
        setErrorMsg(msg);
        setSubmitting(false);
      });
  };

  return (
    <div className="admin__content space-y-8">
      <ContentHeader />

      {/* Header Banner */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-cyan-500/20 border border-cyan-400/50 text-cyan-300">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Ballot Initialization Protocol</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Create New Election Race
        </h1>
        <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
          Configure a sovereign election race and designate authorized candidate nominees for blockchain voter tallies.
        </p>
      </div>

      {/* Form Container */}
      <div className="rounded-2xl border border-slate-750 bg-slate-900/90 backdrop-blur-md p-6 sm:p-8 shadow-2xl max-w-3xl">
        <form onSubmit={handleSubmit} method="POST" className="space-y-6">
          {errorMsg && (
            <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/40 text-rose-300 text-xs flex items-center gap-2.5">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div className="space-y-5">
            <InputField
              label="Election Title"
              name="name"
              placeholder="e.g. 2026 Presidential General Election"
              required
            />

            <InputTags
              setCandidates={setCandidates}
              candidates={candidates}
            />
          </div>

          <div className="pt-4 border-t border-slate-800 flex items-center justify-end">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-bold bg-cyan-400 hover:bg-cyan-300 text-slate-950 transition-all duration-200 shadow-[0_0_20px_-5px_rgba(6,182,212,0.4)] cursor-pointer disabled:opacity-50"
            >
              <Vote className="w-4 h-4" />
              <span>{submitting ? "Deploying Election..." : "Deploy Election"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddElection;
