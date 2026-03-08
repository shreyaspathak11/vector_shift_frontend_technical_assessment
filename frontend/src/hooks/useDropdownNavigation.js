import { useState } from "react";

/**
 * useDropdownNavigation Hook
 * Handles keyboard navigation (ArrowUp, ArrowDown, Enter, Tab, Escape)
 * for a list of items.
 */
export const useDropdownNavigation = ({ itemCount, onSelect, onCancel, initialIndex = 0 }) => {
  const [selectedIndex, setSelectedIndex] = useState(initialIndex);

  const handleKeyDown = (e) => {
    if (itemCount === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % itemCount);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + itemCount) % itemCount);
    } else if (e.key === "Enter" || e.key === "Tab") {
      e.preventDefault();
      onSelect(selectedIndex);
    } else if (e.key === "Escape") {
      onCancel?.();
    }
  };

  return {
    selectedIndex,
    setSelectedIndex,
    handleKeyDown,
  };
};
