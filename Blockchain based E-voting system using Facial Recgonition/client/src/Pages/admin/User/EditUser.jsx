import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import ContentHeader from "../../../Components/ContentHeader";
import InputField from "../../../Components/Form/InputField";
import { serverLink } from "../../../Data/Variables";
import { Edit3, Upload, RefreshCw, AlertCircle } from "lucide-react";

const EditUser = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedFileName, setSelectedFileName] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    async function getData() {
      try {
        const link = serverLink + "user/" + id;
        const t = await axios.get(link);
        setData(t.data);
      } catch (err) {
        console.error("Error loading user for edit:", err);
      } finally {
        setLoading(false);
      }
    }
    getData();
  }, [id]);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFileName(e.target.files[0].name);
    } else {
      setSelectedFileName("");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg("");

    const username = e.target.username?.value?.trim();
    const fname = e.target.fname?.value?.trim();
    const lname = e.target.lname?.value?.trim();
    const email = e.target.email?.value?.trim();
    const mobile = e.target.mobile?.value?.trim();
    const profile = e.target.profile?.files?.[0];

    setSubmitting(true);
    const sendData = new FormData();
    sendData.append("username", username);
    sendData.append("fname", fname);
    sendData.append("lname", lname);
    sendData.append("email", email);
    sendData.append("mobile", mobile);
    if (profile) {
      sendData.append("profile", profile);
      sendData.append("avatar", username + "." + profile.name.split(".").pop());
    }

    const link = serverLink + "user/edit/" + data._id;

    axios
      .post(link, sendData)
      .then((res) => {
        if (res.status === 201) {
          navigate("/admin/user");
        } else {
          setErrorMsg("Failed to update user profile.");
          setSubmitting(false);
        }
      })
      .catch((err) => {
        console.error("User update error:", err);
        setErrorMsg("Failed to update user profile.");
        setSubmitting(false);
      });
  };

  return (
    <div className="admin__content space-y-8">
      <ContentHeader />

      {/* Header Banner */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-cyan-500/20 border border-cyan-400/50 text-cyan-300">
          <Edit3 className="w-3.5 h-3.5" />
          <span>Voter Identity Modification</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Modify Voter Profile
        </h1>
        <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
          Update registered demographic credentials or refresh the biometric facial portrait baseline.
        </p>
      </div>

      {loading ? (
        <div className="py-20 flex flex-col items-center justify-center space-y-3">
          <RefreshCw className="w-8 h-8 text-cyan-400 animate-spin" />
          <p className="text-xs font-mono text-slate-400">Loading voter profile from ledger...</p>
        </div>
      ) : data ? (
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
                <InputField
                  label="Username"
                  name="username"
                  defaultValue={data.username}
                  required
                />
              </div>

              <div>
                <InputField
                  label="First Name"
                  name="fname"
                  defaultValue={data.fname}
                  required
                />
              </div>

              <div>
                <InputField
                  label="Last Name"
                  name="lname"
                  defaultValue={data.lname}
                  required
                />
              </div>

              <div className="sm:col-span-2">
                <InputField
                  label="Email Address"
                  name="email"
                  type="email"
                  defaultValue={data.email}
                  required
                />
              </div>

              <div className="sm:col-span-2">
                <InputField
                  label="Mobile Phone"
                  name="mobile"
                  type="tel"
                  defaultValue={data.mobile}
                  required
                />
              </div>

              {/* Biometric Portrait Update Dropzone */}
              <div className="sm:col-span-2 space-y-2">
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
                  Update Biometric Portrait Photo (Optional)
                </label>

                <label
                  htmlFor="profile"
                  className="group relative flex flex-col items-center justify-center p-6 rounded-2xl border-2 border-dashed border-slate-700 hover:border-cyan-400/80 bg-slate-950/60 hover:bg-slate-950/90 transition-all duration-200 cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-xl bg-slate-800 border border-slate-700 group-hover:border-cyan-400/50 flex items-center justify-center text-cyan-400 group-hover:scale-105 transition-all mb-3">
                    <Upload className="w-5 h-5" />
                  </div>
                  <div className="text-center">
                    <span className="text-sm font-semibold text-white group-hover:text-cyan-300 transition-colors">
                      {selectedFileName ? selectedFileName : "Choose new facial portrait image (or leave empty to keep current)"}
                    </span>
                    <p className="text-[11px] text-slate-400 mt-1">
                      PNG, JPG or WEBP to replace the existing facial landmark baseline.
                    </p>
                  </div>
                  <input
                    type="file"
                    id="profile"
                    name="profile"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 flex items-center justify-end">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-bold bg-cyan-400 hover:bg-cyan-300 text-slate-950 transition-all duration-200 shadow-[0_0_20px_-5px_rgba(6,182,212,0.4)] cursor-pointer disabled:opacity-50"
              >
                <Edit3 className="w-4 h-4" />
                <span>{submitting ? "Updating Profile..." : "Save Changes"}</span>
              </button>
            </div>
          </form>
        </div>
      ) : (
        <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800 text-center text-slate-400 text-xs">
          User record not found.
        </div>
      )}
    </div>
  );
};

export default EditUser;
