import { useState, useMemo } from "react";
import { Position } from "reactflow";
import { Code, Plus, Trash2 } from "lucide-react";

import { VARIABLE_TYPES } from "../../constants/nodeConstants";
import { BaseNode } from "./BaseNode";
import { Select } from "../../ui/Select";
import { TextField } from "../../ui/TextField";
import { Textarea } from "../../ui/Textarea";
import { Button } from "../../ui/Button";

/**
 * CodeNode — simplified code execution node with dynamic inputs.
 */

export const CodeNode = ({ id, data }) => {
  const [name, setName] = useState(data?.name || id.replace("code-", "code_execution_"));
  const [view, setView] = useState("Inputs");

  // Manage lists for both inputs and outputs
  const [inputs, setInputs] = useState(data?.inputs || [{ id: Date.now(), name: "input_0", type: "int" }]);
  const [outputs, setOutputs] = useState(data?.outputs || [{ id: Date.now() + 1, name: "output_0", type: "int" }]);
  const [code, setCode] = useState(data?.code || "def main(input_0):\n  return input_0");

  const isInputView = view === "Inputs";
  const activeList = isInputView ? inputs : outputs;
  const setActiveList = isInputView ? setInputs : setOutputs;

  const addItem = () => {
    const list = activeList;
    const prefix = isInputView ? "input_" : "output_";
    setActiveList([...list, { id: Date.now(), name: `${prefix}${list.length}`, type: "int" }]);
  };

  const removeItem = (itemId) => {
    if (activeList.length > 1) {
      setActiveList(activeList.filter((item) => item.id !== itemId));
    }
  };

  const updateItem = (itemId, field, value) => {
    setActiveList(activeList.map((item) => (item.id === itemId ? { ...item, [field]: value } : item)));
  };

  // Create handles dynamically for both sides
  const handles = useMemo(() => {
    const inputHandles = inputs.map((input) => ({
      type: "target",
      position: Position.Left,
      id: input.name,
    }));
    const outputHandles = outputs.map((output) => ({
      type: "source",
      position: Position.Right,
      id: output.name,
    }));
    return [...inputHandles, ...outputHandles];
  }, [inputs, outputs]);

  return (
    <BaseNode
      id={id}
      title="Code Execution"
      description="Executes custom code with dynamic I/O."
      icon={Code}
      handles={handles}
    >
      {/* Name of the node */}
      <TextField
        label="Name:"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="execution_name"
      />

      {/* Tab Switcher */}
      <div className="toggle-container">
        <button
          className={`toggle-tab ${isInputView ? "active" : ""}`}
          onClick={() => setView("Inputs")}
        >
          Inputs
        </button>
        <button
          className={`toggle-tab ${!isInputView ? "active" : ""}`}
          onClick={() => setView("Outputs")}
        >
          Outputs
        </button>
      </div>

      {/* Inputs section */}
      <div className="code-node-inputs-section">
        <div className="code-node-io-header">
          <div className="code-node-header-label">Name</div>
          <div className="code-node-header-label">Type</div>
          <div className="code-node-spacer"></div>
        </div>

        {activeList.map((item) => (
          <div
            key={item.id}
            className="code-node-io-row"
          >
            <TextField
              value={item.name}
              onChange={(e) => updateItem(item.id, "name", e.target.value)}
              placeholder="variable_name"
              className="io-clean"
            />
            <Select
              value={item.type}
              options={VARIABLE_TYPES}
              onChange={(e) => updateItem(item.id, "type", e.target.value)}
              className="io-clean"
            />
            <Button
              variant="danger"
              icon={Trash2}
              onClick={() => removeItem(item.id)}
              title={`Remove ${view.slice(0, -1)}`}
            />
          </div>
        ))}
      </div>

      {/* Add Input/Output Button */}
      <Button
        variant="secondary"
        icon={Plus}
        onClick={addItem}
        className="btn-full-dashed"
      >
        Add {view.slice(0, -1)}
      </Button>

      {/* Code Input */}
      <Textarea
        label="Code:"
        value={code}
        onChange={(e) => setCode(e.target.value)}
        rows={6}
        placeholder="Write your code here..."
      />
    </BaseNode>
  );
};
