/**
 * PipelineNode Component
 * Represents a node type in the toolbar that can be dragged onto the canvas.
 */
export const PipelineNode = ({ type, label, icon: Icon }) => {
  const onDragStart = (event, nodeType) => {
    const appData = { nodeType };
    event.target.style.cursor = "grabbing";
    // Store the node type to be retrieved by the canvas on drop
    event.dataTransfer.setData("application/reactflow", JSON.stringify(appData));
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <div
      className="draggable-node"
      onDragStart={(event) => onDragStart(event, type)}
      // Reset cursor style when dragging is finished
      onDragEnd={(event) => (event.target.style.cursor = "grab")}
      draggable
    >
      {Icon && (
        <Icon
          size={18}
          className="draggable-node-icon"
        />
      )}
      <span className="draggable-node-label">{label}</span>
    </div>
  );
};
