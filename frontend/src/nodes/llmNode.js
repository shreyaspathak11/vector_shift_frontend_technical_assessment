import { useState } from "react";
import { Position } from "reactflow";
import { Cpu } from "lucide-react";

import { BaseNode } from "./BaseNode";
import { Textarea } from "../ui/Textarea";

/**
 * LLMNode — represents a Large Language Model inference step.
 */
export const LLMNode = ({ id, data }) => {
  const [systemPrompt, setSystemPrompt] = useState(data?.systemPrompt || "");
  const [userPrompt, setUserPrompt] = useState(data?.userPrompt || "");

  const handles = [
    { type: "target", position: Position.Left, id: "system", style: { top: "33%" } },
    { type: "target", position: Position.Left, id: "prompt", style: { top: "67%" } },
    { type: "source", position: Position.Right, id: "response" },
  ];

  return (
    <BaseNode
      id={id}
      title="LLM"
      icon={Cpu}
      handles={handles}
    >
      <Textarea
        label="System Prompt(Instruction)"
        value={systemPrompt}
        onChange={(e) => setSystemPrompt(e.target.value)}
        rows={2}
        placeholder="System instructions..."
      />
      <Textarea
        label="User Prompt:"
        value={userPrompt}
        onChange={(e) => setUserPrompt(e.target.value)}
        rows={3}
        placeholder="User request..."
      />
    </BaseNode>
  );
};
