import { X } from "lucide-react";

/**
 * Pill Component
 */
export const Pill = ({ label, onRemove, icon: Icon, className = "", iconClassName = "", removeClassName = "" }) => {
  return (
    <div className={`variable-tag ${className}`}>
      {Icon && (
        <Icon
          size={12}
          className={`variable-tag-icon ${iconClassName}`}
        />
      )}
      <span>{label}</span>
      {onRemove && (
        <X
          size={12}
          className={`variable-tag-remove ${removeClassName}`}
          onClick={onRemove}
        />
      )}
    </div>
  );
};
