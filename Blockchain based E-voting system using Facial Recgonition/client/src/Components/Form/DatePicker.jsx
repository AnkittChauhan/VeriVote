import React from "react";

const DatePicker = ({ title, name, max = "2001-08-13", value, defaultValue, required = true }) => {
  return (
    <div className="space-y-1.5 w-full">
      {title && (
        <label
          htmlFor={name}
          className="block text-xs font-bold text-slate-300 uppercase tracking-wider"
        >
          {title} {required && <span className="text-cyan-400">*</span>}
        </label>
      )}
      <input
        type="date"
        id={name}
        name={name}
        max={max}
        required={required}
        defaultValue={defaultValue !== undefined ? defaultValue : (value !== undefined ? value : "")}
        className="w-full px-4 py-3 rounded-xl bg-slate-950/70 border border-slate-700/80 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all duration-200"
      />
    </div>
  );
};

export default DatePicker;
