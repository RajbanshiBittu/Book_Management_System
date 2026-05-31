"use client";

import { useState } from "react";

export default function Textarea({
  placeholder = "",
  value = "",
  onChange,
  disabled = false,
  error = false,
  label,
  required = false,
  hint,
  rows = 4,
  maxLength,
  className = "",
  ...props
}) {
  const [charCount, setCharCount] = useState(value?.length || 0);

  const handleChange = (e) => {
    setCharCount(e.target.value.length);
    onChange?.(e);
  };

  const baseStyles =
    "w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-0 transition-colors font-normal resize-none";

  const errorStyles = error
    ? "border-red-500 focus:ring-red-500 bg-red-50"
    : "border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 bg-white hover:border-gray-400";

  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      <textarea
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
        disabled={disabled}
        rows={rows}
        maxLength={maxLength}
        className={`${baseStyles} ${errorStyles} ${className}`}
        {...props}
      />

      <div className="flex items-end justify-between mt-1.5">
        {error && hint && (
          <p className="text-red-600 text-sm">{hint}</p>
        )}
        {!error && hint && (
          <p className="text-gray-500 text-sm">{hint}</p>
        )}
        {maxLength && (
          <p className="text-gray-400 text-xs">
            {charCount}/{maxLength}
          </p>
        )}
      </div>
    </div>
  );
}
