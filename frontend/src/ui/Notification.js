/**
 * Notification Component
 * Displays pipeline analysis results.
 */
import { X, CheckCircle2, AlertCircle, BarChart3, Binary, Network } from "lucide-react";
import { useStore } from "../store";

export const Notification = () => {
  const { notification, setNotification } = useStore();

  if (!notification) return null;

  const { title, num_nodes, num_edges, is_dag, type = "success" } = notification;

  return (
    <div
      className="notification-overlay"
      onClick={() => setNotification(null)}
    >
      <div
        className={`notification-modal ${type}`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="notification-close"
          onClick={() => setNotification(null)}
        >
          <X size={20} />
        </button>

        <div className="notification-header">
          <div className="notification-icon">
            {type === "success" ? (
              <CheckCircle2
                size={32}
                className="text-green-500"
              />
            ) : (
              <AlertCircle
                size={32}
                className="text-red-500"
              />
            )}
          </div>
          <h2 className="notification-title">{title}</h2>
        </div>

        <div className="notification-content">
          <div className="stat-card">
            <div className="stat-icon nodes">
              <BarChart3 size={20} />
            </div>
            <div className="stat-info">
              <span className="stat-label">Total Nodes</span>
              <span className="stat-value">{num_nodes}</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon edges">
              <Network size={20} />
            </div>
            <div className="stat-info">
              <span className="stat-label">Total Edges</span>
              <span className="stat-value">{num_edges}</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon dag">
              <Binary size={20} />
            </div>
            <div className="stat-info">
              <span className="stat-label">Is DAG</span>
              <span className={`stat-value ${is_dag ? "dag-yes" : "dag-no"}`}>
                {is_dag ? (
                  <>
                    YES, Perfect DAG{" "}
                    <CheckCircle2
                      size={16}
                      style={{ display: "inline", marginBottom: "-3px" }}
                    />
                  </>
                ) : (
                  <>
                    NO, Has Cycles{" "}
                    <AlertCircle
                      size={16}
                      style={{ display: "inline", marginBottom: "-3px" }}
                    />
                  </>
                )}
              </span>
            </div>
          </div>
        </div>

        <button
          className="notification-button"
          onClick={() => setNotification(null)}
        >
          Continue Building
        </button>
      </div>
    </div>
  );
};
