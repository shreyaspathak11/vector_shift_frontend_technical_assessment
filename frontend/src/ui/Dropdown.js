import React from "react";

/**
 * Dropdown Component
 * Renders a list of items with a header and selection highlighting.
 */
export const Dropdown = ({ items, selectedIndex, onItemClick, onItemHover, renderItem, getItemClassName, header = "Suggestions", emptyMessage = "No suggestions available" }) => {
  return (
    <div className="suggestion-box">
      {header && <div className="suggestion-header">{header}</div>}
      {items.length === 0 ? (
        <div className="suggestion-item-empty">{emptyMessage}</div>
      ) : (
        items.map((item, index) => (
          <div
            key={item.id || index}
            className={`suggestion-item ${selectedIndex === index ? "selected" : ""} ${getItemClassName ? getItemClassName(item, index) : ""}`}
            onClick={() => onItemClick(item)}
            onMouseEnter={() => onItemHover(index)}
          >
            {renderItem(item, index)}
          </div>
        ))
      )}
    </div>
  );
};
