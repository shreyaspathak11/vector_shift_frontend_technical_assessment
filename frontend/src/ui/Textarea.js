import React, { forwardRef } from "react";

/**
 * Textarea Component
 */
export const Textarea = forwardRef(({ label, value, onChange, onKeyDown, placeholder = "", rows = 2, decoration = null, children = null, className = "" }, ref) => {
  return (
    <div
      className={`node-input-group ${className}`}
      style={{ position: "relative" }}
    >
      {label && <label>{label}</label>}
      <div className="input-with-tags">
        {decoration}
        <textarea
          ref={ref}
          value={value}
          placeholder={placeholder}
          onChange={onChange}
          onKeyDown={onKeyDown}
          rows={rows}
          style={{ width: "100%", boxSizing: "border-box", resize: "none" }}
        />
      </div>
      {children}
    </div>
  );
});

Textarea.displayName = "Textarea";
