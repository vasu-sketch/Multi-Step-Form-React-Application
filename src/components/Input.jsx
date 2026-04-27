import React from "react";

export default function Input({
  label,
  value,
  onChange,
  required = false,
  type = "text",
  error = "",
  placeholder = ""
}) {
  return (
    <div className="input">
      <label>
        {label} {required && <span style={{ color: "red" }}>*</span>}
      </label>

      <input
        type={type}
        value={value || ""}
        onChange={onChange}
        placeholder={placeholder}
        className={error ? "input-error" : ""}
      />

      {error && <span className="error-text">{error}</span>}
    </div>
  );
}