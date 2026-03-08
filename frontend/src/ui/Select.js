import React from "react";

/**
 * Select Component
 */
export const Select = ({ label, value, onChange, options = [], className = "" }) => {
  return (
    <div className={`node-input-group ${className}`}>
      {label && <label>{label}</label>}
      <select
        value={value}
        onChange={onChange}
      >
        {options.map((option) => (
          <option
            key={option.value || option}
            value={option.value || option}
          >
            {option.label || option}
          </option>
        ))}
      </select>
    </div>
  );
};
