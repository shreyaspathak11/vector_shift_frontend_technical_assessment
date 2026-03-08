import { useState } from "react";
import { Position } from "reactflow";
import { Globe } from "lucide-react";

import { BaseNode } from "./BaseNode";
import { Textarea } from "../../ui/Textarea";
import { Select } from "../../ui/Select";
import { HTTP_METHODS } from "../../constants/nodeConstants";

/**
 * RequestNode — performs an outbound HTTP request.
 */
export const RequestNode = ({ id, data }) => {
  const [method, setMethod] = useState(data?.method || "GET");
  const [url, setUrl] = useState(data?.url || "");

  const handles = [
    { type: "target", position: Position.Left, id: "trigger" },
    { type: "source", position: Position.Right, id: "response" },
  ];

  return (
    <BaseNode
      id={id}
      title="HTTP Request"
      description="Makes an outbound HTTP request."
      icon={Globe}
      handles={handles}
    >
      <Select
        label="Method:"
        value={method}
        onChange={(e) => setMethod(e.target.value)}
        options={HTTP_METHODS}
      />

      <Textarea
        label="URL:"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="https://api.example.com"
        rows={2}
      />
    </BaseNode>
  );
};
