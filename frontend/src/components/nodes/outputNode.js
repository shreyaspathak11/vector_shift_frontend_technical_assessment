import { useState, useEffect } from "react";
import { Position } from "reactflow";
import { Send } from "lucide-react";

import { BaseNode } from "./BaseNode";
import { TextField } from "../../ui/TextField";
import { Select } from "../../ui/Select";
import { OUTPUT_TYPES } from "../../constants/nodeConstants";
import { useStore } from "../../store";

/**
 * OutputNode — represents a pipeline data sink.
 */
export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.outputName || id.replace("customOutput-", "output_"));
  const [outputType, setOutputType] = useState(data?.outputType || "Text");

  const updateNodeField = useStore((state) => state.updateNodeField);

  // Keep the global store in sync so other nodes can read this name
  useEffect(() => {
    updateNodeField(id, "name", currName);
  }, [id, currName, updateNodeField]);

  const handles = [{ type: "target", position: Position.Left, id: "value" }];

  return (
    <BaseNode
      id={id}
      title="Output"
      description="Ends a data flow and captures the result."
      icon={Send}
      handles={handles}
    >
      <TextField
        label="Name:"
        value={currName}
        onChange={(e) => setCurrName(e.target.value)}
        placeholder="Enter name"
      />

      <Select
        label="Type:"
        value={outputType}
        onChange={(e) => setOutputType(e.target.value)}
        options={OUTPUT_TYPES}
      />
    </BaseNode>
  );
};
