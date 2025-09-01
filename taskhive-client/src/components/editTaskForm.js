"use client";
import { useState, useEffect } from "react";

export default function EditTaskForm({ show, task, onClose, onSave }) {
  const [title, setTitle] = useState(task?.title || "");
  const [description, setDescription] = useState(task?.description || "");
  const [status, setStatus] = useState(task?.status || "pending");

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description);
      setStatus(task.status);
    }
  }, [task]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ ...task, title, description, status });
    onClose();
  };

  if (!show) return null;

  return (
    <div
      className="modal show d-flex"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
       backgroundColor: "rgba(0,0,0,0.5)",
        zIndex: 2000,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "1rem",
        overflowY: "auto",
      }}
    >
      <div
        className="glass-card p-4"
        style={{
          width: "100%",
          maxWidth: "800px",
          backdropFilter: "blur(12px)",
            background: "rgba(4, 6, 58, 0.15)",
            border: "1px solid rgba(255,255,255,0.2)",
            borderRadius: "20px",
          display: "flex",
          flexDirection: "column",
          maxHeight: "90vh",
          overflowY: "auto",
        }}
      >
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="text-white">Edit Task</h5>
          <button
            type="button"
            className="btn-close btn-close-white"
            onClick={onClose}
          />
        </div>

        <form
          onSubmit={handleSubmit}
          style={{ flexGrow: 1, display: "flex", flexDirection: "column" }}
        >
          <div className="mb-3">
            <label className="form-label text-white">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="form-control"
              required
            />
          </div>

          <div className="mb-3 flex-grow-1">
            <label className="form-label text-white">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="form-control"
              style={{ minHeight: "150px" }}
            />
          </div>

          <div className="mb-3">
            <label className="form-label text-white">Status</label>
            <div className="d-flex gap-2 mt-1">
              <div
                className={`rounded-pill px-3 py-1 ${status === "completed" ? "bg-success text-white" : "bg-light text-dark"}`}
                onClick={() => setStatus("completed")}
                style={{ cursor: "pointer" }}
              >
                Completed
              </div>
              <div
                className={`rounded-pill px-3 py-1 ${status === "in-progress" ? "bg-warning" : "bg-light text-dark"}`}
                onClick={() => setStatus("in-progress")}
                style={{ cursor: "pointer" }}
              >
                In Progress
              </div>
              <div
                className={`rounded-pill px-3 py-1 ${status === "pending" ? "bg-danger text-white" : "bg-light text-dark"}`}
                onClick={() => setStatus("pending")}
                style={{ cursor: "pointer" }}
              >
                Pending
              </div>
            </div>
          </div>

          <div className="mt-auto d-flex justify-content-end gap-2">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
