import { useState } from "react";
import { Position } from "reactflow";
import { ArrowDownAZ } from "lucide-react";

import { BaseNode } from "./BaseNode";
import { Select } from "../../ui/Select";
import { SORT_ORDERS } from "../../constants/nodeConstants";

/**
 * SortNode — sorts an array of items in the specified order.
 */
export const SortNode = ({ id, data }) => {
  const [order, setOrder] = useState(data?.order || "asc");

  const handles = [
    { type: "target", position: Position.Left, id: "array" },
    { type: "source", position: Position.Right, id: "sorted" },
  ];

  return (
    <BaseNode
      id={id}
      title="Sort"
      description="Orders a list of data based on a key."
      icon={ArrowDownAZ}
      handles={handles}
    >
      <Select
        label="Order:"
        value={order}
        onChange={(e) => setOrder(e.target.value)}
        options={SORT_ORDERS}
      />
    </BaseNode>
  );
};
