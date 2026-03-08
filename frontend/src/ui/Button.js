import React from "react";

/**
 * Button Component
 * A consistent, stylized button with support for variants and icons.
 */
export const Button = ({ children, onClick, variant = "primary", type = "button", icon: Icon, className = "", disabled = false, title = "" }) => {
  // Determine final class names
  const baseClass = "btn";
  const variantClass = `btn-${variant}`;
  const iconOnlyClass = !children && Icon ? "btn-icon-only" : "";

  const combinedClasses = `${baseClass} ${variantClass} ${iconOnlyClass} ${className}`.trim();

  return (
    <button
      type={type}
      className={combinedClasses}
      onClick={onClick}
      disabled={disabled}
      title={title}
    >
      {Icon && <Icon size={children ? 16 : 18} />}
      {children}
    </button>
  );
};
