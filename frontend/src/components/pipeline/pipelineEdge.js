import { useState } from "react";
import { BaseEdge, EdgeLabelRenderer, getSmoothStepPath } from "reactflow";
import { X } from "lucide-react";

import { useStore } from "../../store";

/**
 * PipelineEdge — a custom edge with a delete button in the middle.
 */
export const PipelineEdge = ({ id, sourceX, sourceY, targetX, targetY, sourcePosition, targetPosition, style = {}, markerEnd }) => {
  const [isConfirming, setIsConfirming] = useState(false);
  const deleteEdge = useStore((s) => s.deleteEdge);

  const [edgePath, labelX, labelY] = getSmoothStepPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  });

  const onEdgeClick = (e) => {
    e.stopPropagation();
    if (isConfirming) {
      deleteEdge(id);
    } else {
      setIsConfirming(true);
    }
  };

  return (
    <>
      <BaseEdge
        path={edgePath}
        markerEnd={markerEnd}
        style={style}
      />
      <EdgeLabelRenderer>
        <div
          style={{
            transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
          }}
          className="edge-label-container nodrag nopan"
          onMouseLeave={() => setIsConfirming(false)}
        >
          <button
            className={`edge-delete-btn ${isConfirming ? "confirming" : ""}`}
            onClick={onEdgeClick}
            title={isConfirming ? "Confirm delete connection" : "Delete connection"}
          >
            <X size={10} />
          </button>
        </div>
      </EdgeLabelRenderer>
    </>
  );
};
