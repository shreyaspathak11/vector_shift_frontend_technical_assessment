// BaseNode.js

import { Handle } from "reactflow";

export const BaseNode = ({ id, title, children, handles = [] }) => {
  return (
    <div className="base-node">
      <div className="node-header">
        <span className="node-title">{title}</span>
      </div>

      <div className="node-content">{children}</div>
      {handles.map((handle, index) => (
        <Handle
          key={`${id}-handle-${index}`}
          type={handle.type}
          position={handle.position}
          id={`${id}-${handle.id}`}
          style={handle.style}
          className="node-handle"
        />
      ))}
    </div>
  );
};
