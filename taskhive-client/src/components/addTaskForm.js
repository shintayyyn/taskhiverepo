"use client";
import { useState } from "react";

export default function TaskForm({ refresh, onClose, show }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("pending");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:4000/tasks/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description, status }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error("Error adding task:", errorData);
        return;
      }

      setTitle("");
      setDescription("");
      setStatus("pending");

      if (typeof refresh === "function") refresh();
      onClose();
    } catch (error) {
      console.error("Error adding task:", error);
    }
  };

  if (!show) return null;

  return (
    <div
      className="modal show d-block"
      tabIndex="-1"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
    >
      <div className="modal-dialog modal-dialog-centered">
        <div
          className="modal-content"
          style={{
            borderRadius: "20px",
            backdropFilter: "blur(12px)",
           background: "rgba(4, 6, 58, 0.15)",
            border: "1px solid rgba(255,255,255,0.2)",
          }}
        >
          <div className="modal-header border-0">
            <h5 className="modal-title fw-bold">Create New Task</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>

          <div className="modal-body px-4">
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <input
                  type="text"
                  placeholder="Title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  className="form-control border-0 bg-light "
                />
              </div>

              <div className="mb-4">
                <textarea
                  placeholder="Description..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="form-control border-0 bg-light"
                  rows="4"
                />
              </div>

              <div className="mb-4">
                <div className="d-flex gap-2 align-items-center">
                  <span className="text-muted">Status:</span>
                  {["completed", "in-progress", "pending"].map((s) => (
                    <div
                      key={s}
                      className={`rounded-pill px-3 py-1 ${
                        status === s
                          ? s === "completed"
                            ? "bg-success text-white"
                            : s === "in-progress"
                            ? "bg-warning"
                            : "bg-danger text-white"
                          : "bg-light text-dark"
                      }`}
                      onClick={() => setStatus(s)}
                      style={{ cursor: "pointer" }}
                    >
                      {s.charAt(0).toUpperCase() + s.slice(1).replace("-", " ")}
                    </div>
                  ))}
                </div>
              </div>

              <div className="modal-footer px-0 pb-0">
                <button
                  type="button"
                  onClick={onClose}
                  className="btn btn-secondary rounded-3"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary rounded-3"
                  style={{ marginLeft: "10px" }}
                >
                  Create Task
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
