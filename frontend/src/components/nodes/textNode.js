import { useState, useMemo, useRef, useEffect } from "react";
import { Position } from "reactflow";
import { shallow } from "zustand/shallow";
import { Type } from "lucide-react";

import { BaseNode } from "./BaseNode";
import { Dropdown } from "../../ui/Dropdown";
import { Pill } from "../../ui/Pill";
import { Textarea } from "../../ui/Textarea";
import { useDropdownNavigation } from "../../hooks/useDropdownNavigation";
import { useStore } from "../../store";
import { OUTPUT_ONLY_TYPES } from "../../constants/nodeConstants";

/**
 * TextNode — represents a text field that can reference other nodes.
 */
export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || "");
  const [variables, setVariables] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const textareaRef = useRef(null);

  const { nodes, edges, onConnect } = useStore(
    (state) => ({
      nodes: state.nodes,
      edges: state.edges,
      onConnect: state.onConnect,
    }),
    shallow,
  );

  // All nodes on the canvas that expose at least one source handle
  const connectableNodes = nodes.filter((n) => n.id !== id && !OUTPUT_ONLY_TYPES.includes(n.type));

  // Hook for dropdown keyboard navigation
  const { selectedIndex, setSelectedIndex, handleKeyDown } = useDropdownNavigation({
    itemCount: connectableNodes.length,
    onSelect: (index) => {
      if (connectableNodes[index]) {
        selectNodeSuggestion(connectableNodes[index]);
      }
    },
    onCancel: () => setShowSuggestions(false),
  });

  // Remove pills whose source node was deleted from the canvas
  useEffect(() => {
    const liveNodeIds = new Set(nodes.map((n) => n.id));
    setVariables((prev) => prev.filter((v) => liveNodeIds.has(v.nodeId)));
  }, [nodes]);

  // On change text we want to show suggestions
  const handleTextChange = (e) => {
    const val = e.target.value;
    setCurrText(val);
    if (val.endsWith("{{")) {
      setShowSuggestions(true);
      setSelectedIndex(0);
    } else {
      setShowSuggestions(false);
    }
  };

  // Select a node suggestion
  const selectNodeSuggestion = (selectedNode) => {
    const nodeName = selectedNode.data?.name || selectedNode.id;

    // Remove the trailing '{{' trigger text; the pill replaces it visually
    setCurrText((prev) => prev.substring(0, prev.lastIndexOf("{{")).trimEnd());

    // Ignore if already pinned
    if (variables.some((v) => v.nodeId === selectedNode.id)) {
      setShowSuggestions(false);
      return;
    }

    setVariables((prev) => [...prev, { nodeId: selectedNode.id, nodeName }]);
    setShowSuggestions(false);

    // Locate the selected node's first source handle in the DOM.
    const sourceHandleEl = document.querySelector(`.react-flow__handle.source[data-nodeid="${selectedNode.id}"]`);
    const sourceHandleId = sourceHandleEl?.getAttribute("data-handleid");

    if (!sourceHandleId) return;

    const targetHandleId = `${id}-var-${nodeName}`;

    // Prevent duplicate edges
    const edgeExists = edges.some((e) => e.source === selectedNode.id && e.sourceHandle === sourceHandleId && e.target === id && e.targetHandle === targetHandleId);

    if (!edgeExists) {
      setTimeout(() => {
        onConnect({ source: selectedNode.id, sourceHandle: sourceHandleId, target: id, targetHandle: targetHandleId });
      }, 50);
    }

    textareaRef.current?.focus();
  };

  // Remove variable from the text node
  const removeVariable = (nodeId) => {
    setVariables((prev) => prev.filter((v) => v.nodeId !== nodeId));
  };

  // Calculate handles based on the number of variables
  const handles = useMemo(() => {
    const base = [{ type: "source", position: Position.Right, id: "output" }];
    const varHandles = variables.map((v, i) => ({
      type: "target",
      position: Position.Left,
      id: `var-${v.nodeName}`,
      style: { top: `${(i + 1) * (100 / (variables.length + 1))}%` },
    }));
    return [...base, ...varHandles];
  }, [variables]);

  // Calculate rows based on the number of lines in the text
  const rows = Math.min(10, Math.max(2, currText.split("\n").length));

  return (
    <BaseNode
      id={id}
      title="Text"
      description="Handles static text with dynamic variable support."
      icon={Type}
      handles={handles}
    >
      <Textarea
        ref={textareaRef}
        label="Text:"
        value={currText}
        placeholder="Type {{ to add a variable"
        onChange={handleTextChange}
        onKeyDown={(e) => showSuggestions && handleKeyDown(e)}
        rows={rows}
        decoration={
          variables.length > 0 && (
            <div className="selected-variables">
              {variables.map((v) => (
                <Pill
                  key={v.nodeId}
                  label={v.nodeName}
                  icon={Type}
                  onRemove={() => removeVariable(v.nodeId)}
                />
              ))}
            </div>
          )
        }
      >
        {showSuggestions && (
          <Dropdown
            items={connectableNodes}
            selectedIndex={selectedIndex}
            onItemClick={selectNodeSuggestion}
            onItemHover={setSelectedIndex}
            getItemClassName={(node) => (variables.some((v) => v.nodeId === node.id) ? "suggestion-item-added" : "")}
            header="Connect to Node"
            emptyMessage="No connectable nodes on canvas"
            renderItem={(node) => {
              const nodeName = node.data?.name || node.id;
              const alreadyAdded = variables.some((v) => v.nodeId === node.id);
              return (
                <>
                  <span className="node-type-tag">{node.type}</span>
                  {nodeName}
                  {alreadyAdded && <span className="suggestion-added-badge">✓ added</span>}
                </>
              );
            }}
          />
        )}
      </Textarea>
    </BaseNode>
  );
};
