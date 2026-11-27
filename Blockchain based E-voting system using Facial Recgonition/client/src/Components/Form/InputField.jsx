import React from "react";

const InputField = ({
  label,
  name,
  type = "text",
  id,
  required = true,
  value,
  defaultValue,
  disabled = false,
  placeholder,
  className = "",
  onChange,
  autoComplete = "on",
  inputProps,
}) => {
  const inputId = id || name;
  const initialVal = defaultValue !== undefined ? defaultValue : (value !== undefined ? value : "");

  return (
    <div className="space-y-1.5 w-full">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-xs font-bold text-slate-300 uppercase tracking-wider"
        >
          {label} {required && <span className="text-cyan-400">*</span>}
        </label>
      )}
      <input
        id={inputId}
        name={name}
        type={type}
        required={required}
        disabled={disabled}
        defaultValue={initialVal}
        onChange={onChange}
        placeholder={placeholder || (label ? `Enter ${label.toLowerCase()}` : "")}
        autoComplete={autoComplete}
        className={`w-full px-4 py-3 rounded-xl bg-slate-950/70 border border-slate-700/80 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
        {...inputProps}
      />
    </div>
  );
};

export default InputField;
