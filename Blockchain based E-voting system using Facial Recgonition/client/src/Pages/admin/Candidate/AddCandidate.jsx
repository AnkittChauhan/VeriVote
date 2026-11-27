import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import ContentHeader from "../../../Components/ContentHeader";
import InputField from "../../../Components/Form/InputField";
import DatePicker from "../../../Components/Form/DatePicker";
import { serverLink } from "../../../Data/Variables";
import { UserCheck, Sparkles, AlertCircle } from "lucide-react";

export default function AddCandidate() {
  const today = new Date();
  const maxDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  const navigate = useNavigate();
  const [join, setJoin] = useState(2000);
  const [errorMsg, setErrorMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg("");

    const username = e.target.username?.value?.trim();
    const firstName = e.target.fname?.value?.trim();
    const lastName = e.target.lname?.value?.trim();
    const dob = e.target.dob?.value;
    const qualification = e.target.qualification?.value?.trim();
    const location = e.target.location?.value?.trim();
    const description = e.target.description?.value?.trim();

    if (!username) {
      setErrorMsg("Candidate username is required.");
      return;
    }
    if (!firstName) {
      setErrorMsg("First name is required.");
      return;
    }
    if (!dob) {
      setErrorMsg("Date of Birth is required.");
      return;
    }
    if (!qualification) {
      setErrorMsg("Qualification is required.");
      return;
    }
    if (!location) {
      setErrorMsg("Location is required.");
      return;
    }

    setSubmitting(true);
    const data = {
      username,
      firstName,
      lastName,
      dob,
      qualification,
      join: Number(join),
      location,
      description,
    };

    axios
      .post(serverLink + "candidate/register", data)
      .then((res) => {
        if (res.status === 201) {
          navigate("/admin/candidate");
        } else {
          setErrorMsg(typeof res.data === "string" ? res.data : "Failed to register candidate.");
          setSubmitting(false);
        }
      })
      .catch((err) => {
        console.error("Candidate creation error:", err);
        const msg =
          (typeof err.response?.data === "string"
            ? err.response?.data
            : err.response?.data?.message) ||
          "Network error or backend unavailable. Please try again.";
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
          <span>Electoral Candidacy Protocol</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Nominate New Candidate
        </h1>
        <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
          Register a political candidate profile with verifiable qualifications and platform credentials for ballot placement.
        </p>
      </div>

      {/* Form Container */}
      <div className="rounded-2xl border border-slate-750 bg-slate-900/90 backdrop-blur-md p-6 sm:p-8 shadow-2xl max-w-4xl">
        <form onSubmit={handleSubmit} method="POST" className="space-y-6">
          {errorMsg && (
            <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/40 text-rose-300 text-xs flex items-center gap-2.5">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="sm:col-span-2">
              <InputField label="Candidate Username" name="username" placeholder="e.g. senator_smith" required />
            </div>

            <div>
              <InputField label="First Name" name="fname" placeholder="Jane" required />
            </div>

            <div>
              <InputField label="Last Name" name="lname" placeholder="Smith" required />
            </div>

            <div>
              <DatePicker name="dob" title="Date of Birth" max={maxDate} required />
            </div>

            <div className="space-y-1.5 w-full">
              <label htmlFor="join" className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
                Politics Join Year <span className="text-cyan-400">*</span>
              </label>
              <input
                type="number"
                id="join"
                name="join"
                min="1900"
                max="2099"
                value={join}
                onChange={(e) => setJoin(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-950/70 border border-slate-700/80 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all duration-200"
                required
              />
            </div>

            <div>
              <InputField label="Qualification" name="qualification" placeholder="e.g. Master in Public Policy" required />
            </div>

            <div>
              <InputField label="Constituency / Location" name="location" placeholder="e.g. District 7, Metropolis" required />
            </div>

            <div className="sm:col-span-2 space-y-1.5">
              <label htmlFor="description" className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
                Candidate Bio & Platform Manifesto
              </label>
              <textarea
                id="description"
                name="description"
                rows="4"
                placeholder="Key campaign initiatives, civic record, and platform pledges..."
                className="w-full px-4 py-3 rounded-xl bg-slate-950/70 border border-slate-750 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all duration-200"
              ></textarea>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800 flex items-center justify-end">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-bold bg-cyan-400 hover:bg-cyan-300 text-slate-950 transition-all duration-200 shadow-[0_0_20px_-5px_rgba(6,182,212,0.4)] cursor-pointer disabled:opacity-50"
            >
              <UserCheck className="w-4 h-4" />
              <span>{submitting ? "Registering Candidate..." : "Nominate Candidate"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
