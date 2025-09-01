"use client";
import { useState } from "react";
import DataTable, { Alignment } from "react-data-table-component";

export default function TaskTable({ tasks = [], onEdit, refresh }) {
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10; 

  const openDeleteModal = (task) => {
    setSelectedTask(task);
    setDeleteModalOpen(true);
  };

  const closeDeleteModal = () => {
    setSelectedTask(null);
    setDeleteModalOpen(false);
  };

  const confirmDelete = async () => {
    if (!selectedTask) return;
    await fetch(`http://localhost:4000/tasks/${selectedTask._id}`, { method: "DELETE" });
    closeDeleteModal();
    refresh();
  };

  const customStyles = {
    table: {
      style: {
        overflowX: "hidden",
        borderCollapse: "separate",
        borderSpacing: "0 8px",
      },
    },
    rows: {
      style: {
        display: "flex",
        textAlign: "center",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "rgba(255,255,255,0.05)", // subtle dark transparent for base
        transition: "all 0.3s ease",
      },
    highlightOnHoverStyle: {
      backgroundColor: "rgba(77,168,255,0.4)", // more visible blue overlay
      color: "#fff", // ensure text stays white
      transform: "scale(1.01)",
      borderRadius: "8px",
      transition: "all 0.3s ease",
    },
  },
  headCells: {
    style: {
      fontWeight: "800", // bold
      color: "linear-gradient(135deg, #4DA8FF, #0A2B5B)",     // optional white text
      fontSize: "1.2rem",
    },
  },
  cells: {
    style: {
      fontFamily: "Poppins",
      color: "#0A2B5B",       // white text for all data cells
      fontSize: "18px", // adjust font size
      padding: "10px 8px",
    },
  },
};


  const columns = [
    {
      name: "Task No.",
      selector: (_, index) => (currentPage - 1) * rowsPerPage + index + 1,
      sortable: true,
      center: true, // center the column
    },
    { name: "Title", selector: row => row.title, sortable: true },
    { name: "Description", selector: row => row.description },
    {
      name: "Status",
      selector: row => row.status,
      cell: row => (
        <span
          className="badge rounded-pill px-3 py-2"
          style={{
            background:
              row.status === "completed"
                ? "linear-gradient(135deg, #4DA8FF, #0A2B5B)"
                : row.status === "in-progress"
                ? "linear-gradient(135deg, #FFD93D, #FFB347)"
                : "linear-gradient(135deg, #FF6B6B, #C92A2A)",
            color: "#fff",
            fontSize: "0.85rem",
          }}
        >
          {row.status === "completed"
            ? "Completed"
            : row.status === "in-progress"
            ? "In-Progress"
            : "Pending"}
        </span>
      ),
    },
    {
      name: "Actions",
      cell: row => (
        <div className="d-flex justify-content-center gap-2">
          <button
            onClick={() => onEdit(row)}
            className="btn btn-sm fw-semibold"
            style={{
              background: "linear-gradient(135deg, #4DA8FF, #0A2B5B)",
              border: "none",
              color: "white",
              borderRadius: "8px",
              padding: "4px 10px",
            }}
          >
            Edit
          </button>
          <button
            onClick={() => openDeleteModal(row)}
            className="btn btn-sm fw-semibold"
            style={{
              background: "linear-gradient(135deg, #FF6B6B, #C92A2A)",
              border: "none",
              color: "white",
              borderRadius: "8px",
              padding: "4px 10px",
            }}
          >
            Delete
          </button>
        </div>
      ),
    },
  ];

  return (
    <>
      <DataTable
        columns={columns}
        data={tasks}
        center
        pagination
        paginationPerPage={rowsPerPage}
      onChangePage={(page) => setCurrentPage(page)}
        responsive
        highlightOnHover
        striped
        customStyles={customStyles}
         noDataComponent={
      <div className="text-center py-4 text-dark bg-white">
      No task/s found.
    </div>
  }
      />


      {/* Inline Delete Modal */}
      {deleteModalOpen && (
        <div className="modal fade show d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content" style={{

                    borderRadius: "20px",
            backdropFilter: "blur(12px)",
           background: "rgba(4, 6, 58, 0.15)",
            border: "1px solid rgba(255,255,255,0.2)",
                }}>
              <div className="modal-header" >
                <h5 className="modal-title text-white">Delete Task</h5>
                <button type="button" className="btn-close" onClick={closeDeleteModal}></button>
              </div>
              <div className="modal-body text-white">
                Are you sure you want to delete <strong>{selectedTask?.title}</strong>?
              </div>
              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={closeDeleteModal}
                >
                  Cancel
                </button>
                <button
                  className="btn btn-danger"
                  onClick={confirmDelete}
                  style={{
                    background: "linear-gradient(135deg, #FF6B6B, #C92A2A)",
                    border: "none",
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
