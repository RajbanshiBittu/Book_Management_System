"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function Input({
  type = "text",
  placeholder = "",
  value,
  onChange,
  disabled = false,
  error = false,
  label,
  required = false,
  hint,
  icon: Icon,
  iconPosition = "left",
  className = "",
  showPasswordToggle = false,
  ...props
}) {
  const [showPassword, setShowPassword] = useState(false);

  const baseStyles =
    "w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-0 transition-colors font-normal";

  const errorStyles = error
    ? "border-red-500 focus:ring-red-500 bg-red-50"
    : "border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 bg-white hover:border-gray-400";

  const withIconStyles = Icon ? (iconPosition === "left" ? "pl-10" : "pr-10") : "";

  const inputType =
    type === "password" && showPasswordToggle && showPassword
      ? "text"
      : type;

  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      <div className="relative">
        {Icon && iconPosition === "left" && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
            <Icon size={18} />
          </div>
        )}

        <input
          type={inputType}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          disabled={disabled}
          className={`${baseStyles} ${errorStyles} ${withIconStyles} ${className}`}
          {...props}
        />

        {showPasswordToggle && type === "password" && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
            tabIndex={-1}
          >
            {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
          </button>
        )}

        {Icon && iconPosition === "right" && !showPasswordToggle && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
            <Icon size={18} />
          </div>
        )}
      </div>

      {error && hint && (
        <p className="text-red-600 text-sm mt-1">{hint}</p>
      )}

      {!error && hint && (
        <p className="text-gray-500 text-sm mt-1">{hint}</p>
      )}
    </div>
  );
}
