/**
 * SubmitButton Component
 */
import { Send } from "lucide-react";
import { useStore } from "../store";

export const SubmitButton = () => {
  const { setNotification } = useStore();

  const handleSubmit = async () => {
    // Get the latest nodes and edges directly from the store state at submission time
    const { nodes, edges } = useStore.getState();

    try {
      // Send nodes and edges as JSON string in FormData
      const formData = new FormData();
      formData.append("pipeline", JSON.stringify({ nodes, edges }));

      // API endpoint to parse the pipeline
      const response = await fetch("http://localhost:8000/pipelines/parse", {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        const result = await response.json();

        // Use custom notification instead of browser alert
        setNotification({
          title: "Pipeline Analyzed",
          num_nodes: result.num_nodes,
          num_edges: result.num_edges,
          is_dag: result.is_dag,
          type: "success",
        });
      } else {
        setNotification({
          title: "Submission Failed",
          message: "Oops! Something went wrong while analyzing the pipeline.",
          type: "error",
        });
      }
    } catch (error) {
      console.error("Error during pipeline submission:", error);
      setNotification({
        title: "Connection Error",
        message: "Error communicating with the backend.",
        type: "error",
      });
    }
  };

  return (
    <div className="submit-container">
      <button
        type="button"
        onClick={handleSubmit}
        className="submit-button"
      >
        <Send
          size={18}
          className="submit-button-icon"
        />
        Submit Pipeline
      </button>
    </div>
  );
};
