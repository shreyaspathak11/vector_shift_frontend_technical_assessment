import React from "react";

/**
 * TextField Component
 */
export const TextField = ({ label, value, onChange, placeholder = "", type = "text", className = "", min, max }) => {
  return (
    <div className={`node-input-group ${className}`}>
      {label && <label>{label}</label>}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        min={min}
        max={max}
      />
    </div>
  );
};
