import React, { forwardRef } from "react";

/**
 * Textarea Component
 */
export const Textarea = forwardRef(({ label, value, onChange, onKeyDown, placeholder = "", rows = 2, decoration = null, children = null, className = "" }, ref) => {
  return (
    <div className={`node-input-group textarea-container ${className}`}>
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
          className="textarea-raw"
        />
      </div>
      {children}
    </div>
  );
});

Textarea.displayName = "Textarea";
