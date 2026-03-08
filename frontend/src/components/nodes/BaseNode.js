import { useState } from "react";
import { Handle } from "reactflow";
import { X, Minimize2, Maximize2 } from "lucide-react";

import { useStore } from "../../store";

/**
 * BaseNode — shared layout for all pipeline nodes.
 ... contents ...
 */
export const BaseNode = ({ id, title, description, icon: Icon, children, handles = [], className = "" }) => {
  const deleteNode = useStore((s) => s.deleteNode);
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);

  const handleDelete = (e) => {
    e.stopPropagation(); // Prevent node selection/drag start
    if (isConfirmingDelete) {
      deleteNode(id);
    } else {
      setIsConfirmingDelete(true);
    }
  };

  const handleToggleMinimize = (e) => {
    e.stopPropagation(); // Avoid selecting the node while clicking this button
    setIsMinimized(!isMinimized);
  };

  return (
    <div
      className={`base-node ${className}`}
      onMouseLeave={() => setIsConfirmingDelete(false)}
    >
      <div className="node-header">
        <div className="header-left">
          {Icon && (
            <Icon
              size={16}
              className="node-header-icon"
            />
          )}
          <span className="node-title">{title}</span>
        </div>
        <div className="header-actions">
          {isMinimized ? (
            <Maximize2
              size={14}
              className="node-header-action"
              onClick={handleToggleMinimize}
              title="Expand node"
            />
          ) : (
            <Minimize2
              size={14}
              className="node-header-action"
              onClick={handleToggleMinimize}
              title="Minimize node"
            />
          )}
          <X
            size={14}
            className={`node-header-action ${isConfirmingDelete ? "delete-confirm" : ""}`}
            onClick={handleDelete}
            title={isConfirmingDelete ? "Click again to confirm delete" : "Delete node"}
          />
        </div>
      </div>

      {!isMinimized && (
        <>
          {description && (
            <div className="node-description">
              <p>{description}</p>
            </div>
          )}
          {/* Content of the node */}
          <div className="node-content">{children}</div>
        </>
      )}

      {/* Handles of the node */}
      {handles.map((handle, index) => (
        <Handle
          key={`${id}-handle-${index}`}
          type={handle.type}
          position={handle.position}
          id={`${id}-${handle.id}`}
          style={handle.style}
          className={`node-handle ${handle.className || ""}`}
        />
      ))}
    </div>
  );
};
