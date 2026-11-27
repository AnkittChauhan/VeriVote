import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import ContentHeader from "../../../Components/ContentHeader";
import InputField from "../../../Components/Form/InputField";
import { serverLink } from "../../../Data/Variables";
import { UserPlus, Upload, ShieldCheck, AlertCircle } from "lucide-react";

const AddUser = () => {
  const navigate = useNavigate();
  const [locationData, setLocation] = useState({});
  const [selectedFileName, setSelectedFileName] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    async function getData() {
      try {
        const res = await axios.get("https://geolocation-db.com/json/");
        setLocation(res.data);
      } catch (err) {
        console.log("Geolocation lookup failed, defaulting to Local", err);
      }
    }
    getData();
  }, []);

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
    const password = e.target.password?.value;
    const confirmpassword = e.target.confirmpassword?.value;
    const location = locationData?.country_name || "Local";
    const profile = e.target.profile?.files?.[0];

    if (!profile) {
      setErrorMsg("Please upload a facial portrait photo for biometric baseline enrollment.");
      return;
    }

    if (password !== confirmpassword) {
      setErrorMsg("Passwords do not match. Please re-enter.");
      return;
    }

    setSubmitting(true);
    const sendData = new FormData();
    sendData.append("username", username);
    sendData.append("fname", fname);
    sendData.append("lname", lname);
    sendData.append("email", email);
    sendData.append("mobile", mobile);
    sendData.append("password", password);
    sendData.append("location", location);
    sendData.append("profile", profile);
    sendData.append("avatar", username + "." + profile.name.split(".").pop());

    axios
      .post(serverLink + "register", sendData)
      .then((res) => {
        if (res.status === 201) {
          navigate("/admin/user");
        } else {
          setErrorMsg(typeof res.data === "string" ? res.data : "Registration failed.");
          setSubmitting(false);
        }
      })
      .catch((err) => {
        console.error("Voter registration error:", err);
        const msg =
          (typeof err.response?.data === "string"
            ? err.response?.data
            : err.response?.data?.message) ||
          "Network error or registration failed. Please try again.";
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
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Voter Enrollment Protocol</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Enroll New Citizen Voter
        </h1>
        <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
          Register voter demographic credentials and bind a biometric facial portrait for zero-knowledge smart contract verification.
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
              <InputField label="Username" name="username" placeholder="e.g. citizen_john" required />
            </div>

            <div>
              <InputField label="First Name" name="fname" placeholder="John" required />
            </div>

            <div>
              <InputField label="Last Name" name="lname" placeholder="Doe" required />
            </div>

            <div className="sm:col-span-2">
              <InputField label="Email Address" name="email" type="email" placeholder="john.doe@civic.gov" required />
            </div>

            <div className="sm:col-span-2">
              <InputField label="Mobile Phone" name="mobile" type="tel" placeholder="+1 (555) 000-0000" required />
            </div>

            <div>
              <InputField label="Password" name="password" type="password" placeholder="••••••••" required />
            </div>

            <div>
              <InputField label="Confirm Password" name="confirmpassword" type="password" placeholder="••••••••" required />
            </div>

            {/* Biometric Portrait Upload Dropzone */}
            <div className="sm:col-span-2 space-y-2">
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
                Biometric Portrait Photo <span className="text-cyan-400">*</span>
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
                    {selectedFileName ? selectedFileName : "Choose facial portrait image"}
                  </span>
                  <p className="text-[11px] text-slate-400 mt-1">
                    PNG, JPG or WEBP up to 10MB for biometric facial landmark extraction.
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

          <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
            <p className="text-xs text-slate-400">
              Assigned Location: <span className="font-mono text-cyan-300 font-semibold">{locationData?.country_name || "Detecting..."}</span>
            </p>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-bold bg-cyan-400 hover:bg-cyan-300 text-slate-950 transition-all duration-200 shadow-[0_0_20px_-5px_rgba(6,182,212,0.4)] cursor-pointer disabled:opacity-50"
            >
              <UserPlus className="w-4 h-4" />
              <span>{submitting ? "Registering Citizen..." : "Register Voter"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddUser;
