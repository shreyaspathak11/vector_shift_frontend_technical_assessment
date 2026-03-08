import { useState, useEffect } from "react";
import { Position } from "reactflow";
import { Play } from "lucide-react";

import { BaseNode } from "./BaseNode";
import { TextField } from "../../ui/TextField";
import { Select } from "../../ui/Select";
import { INPUT_TYPES } from "../../constants/nodeConstants";
import { useStore } from "../../store";

/**
 * InputNode — represents a pipeline data source.
 * Exposes a single source handle on the right so other nodes can consume its value.
 */
export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.inputName || id.replace("customInput-", "input_"));
  const [inputType, setInputType] = useState(data?.inputType || "Text");

  const updateNodeField = useStore((state) => state.updateNodeField);

  // Keep the global store in sync so the TextNode suggestion dropdown can read this name
  useEffect(() => {
    updateNodeField(id, "name", currName);
  }, [id, currName, updateNodeField]);

  const handles = [{ type: "source", position: Position.Right, id: "value" }];

  return (
    <BaseNode
      id={id}
      title="Input"
      description="Starts a data flow with an input value."
      icon={Play}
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
        value={inputType}
        onChange={(e) => setInputType(e.target.value)}
        options={INPUT_TYPES}
      />
    </BaseNode>
  );
};
