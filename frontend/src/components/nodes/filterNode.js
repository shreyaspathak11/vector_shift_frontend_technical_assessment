import { useState } from "react";
import { Position } from "reactflow";
import { Filter } from "lucide-react";

import { BaseNode } from "./BaseNode";

/**
 * FilterNode — routes data along one of two paths based on a condition.
 */
export const FilterNode = ({ id, data }) => {
  const [condition, setCondition] = useState(data?.condition || "");

  const handles = [
    { type: "target", position: Position.Left, id: "in" },
    { type: "source", position: Position.Right, id: "pass", style: { top: "30%" } },
    { type: "source", position: Position.Right, id: "fail", style: { top: "70%" } },
  ];

  return (
    <BaseNode
      id={id}
      title="Filter"
      description="Filters data based on a defined condition."
      icon={Filter}
      handles={handles}
    >
      <div className="node-input-group">
        <label>
          Condition:
          <input
            type="text"
            value={condition}
            onChange={(e) => setCondition(e.target.value)}
            placeholder="e.g. value > 10"
          />
        </label>
      </div>
    </BaseNode>
  );
};
