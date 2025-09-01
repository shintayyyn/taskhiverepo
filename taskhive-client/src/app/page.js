"use client";
import { useState, useEffect } from "react";
import TaskForm from "@/components/addTaskForm";
import EditTaskForm from "@/components/editTaskForm";
import TaskTable from "@/components/taskLists";
import TeamPage from "@/team/page"; // your Team page
import { House, People, Search } from "react-bootstrap-icons";

export default function Page() {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [activeNav, setActiveNav] = useState("Dashboard");

  // Fetch tasks
  const fetchTasks = async () => {
    try {
      const url = `http://localhost:4000/tasks?q=${search}&status=${status}`;
      const res = await fetch(url);
      const data = await res.json();
      setTasks(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching tasks:", error);
      setTasks([]);
    }
  };

  useEffect(() => {
    if (activeNav === "Dashboard") fetchTasks();
  }, [search, status, activeNav]);

  const handleSaveTask = async (task) => {
    try {
      const taskId = task._id || task.id;
      const method = taskId ? "PUT" : "POST";
      const url = taskId ? `http://localhost:4000/tasks/${taskId}` : `http://localhost:4000/tasks`;

      await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(task),
      });

      if (activeNav === "Dashboard") fetchTasks();
    } catch (error) {
      console.error("Error saving task:", error);
    }
  };

  const handleEditClick = (task) => {
    setSelectedTask(task);
    setShowEditModal(true);
  };

  return (
    <div className="d-flex" style={{ minHeight: "100vh", fontFamily: "Inter, sans-serif", background: "linear-gradient(135deg, #0A2B5B, #4DA8FF)", color: "#fff" }}>
      {/* Sidebar */}
<aside
  className="d-flex flex-column p-3 shadow-lg"
  style={{
    width: "250px",
    backdropFilter: "blur(12px)",
    background: "rgba(255, 255, 255, 0.1)",
    borderRadius: "0 20px 20px 0",
  }}
>
  <h2 className="fw-bold mb-4 text-white d-flex align-items-center gap-2">
  <img 
    src="/img/taskhivelogo.png" 
    alt="TaskHive Icon" 
    style={{ width: "50px", height: "50px" ,borderRadius: "50%"}} 
  />
  TaskHive
</h2>

 <nav className="nav flex-column gap-2">
  {[
    { name: "Dashboard", icon: <House className="me-2" /> },
    { name: "Team", icon: <People className="me-2" /> },
  ].map((item, idx) => {
    const isActive = activeNav === item.name;
    return (
      <button
        key={idx}
        className="nav-link fw-semibold text-white px-3 py-2 rounded d-flex align-items-center"
        style={{
          textAlign: "left",
          transition: "all 0.3s ease",
          background: isActive
            ? "linear-gradient(135deg, #4DA8FF, #0A2B5B)"
            : "transparent",
          border: "none",
        }}
        onMouseEnter={(e) => {
          if (!isActive)
            e.currentTarget.style.background =
              "linear-gradient(135deg, #4DA8FF, #0A2B5B)";
        }}
        onMouseLeave={(e) => {
          if (!isActive) e.currentTarget.style.background = "transparent";
        }}
        onClick={() => setActiveNav(item.name)}
      >
        {item.icon}
        {item.name}
      </button>
    );
  })}
</nav>


</aside>

      {/* Main Content */}
      <main className="flex-grow-1 p-4">
        {activeNav === "Dashboard" && (
          <>
            {/* Header */}
            <header className="d-flex justify-content-between align-items-center mb-4">
  <h3 className="fw-bold">Overview</h3>
  <div style={{ position: "relative", maxWidth: "250px" }}>
    <input
      type="text"
      placeholder="Search..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="form-control"
      style={{
        borderRadius: "12px",
        border: "1px solid rgba(255,255,255,0.3)",
        background: "rgba(255,255,255,0.15)",
        color: "#fff",
        backdropFilter: "blur(8px)",
        paddingLeft: "2.5rem", // space for the icon
      }}
    />
    <Search
      style={{
        position: "absolute",
        left: "10px",
        top: "50%",
        transform: "translateY(-50%)",
        color: "#fff",
      }}
    />
  </div>
</header>


            {/* Overview Cards */}
            <div className="row g-3 mb-4">
              {[ 
                { title: "All Tasks", value: tasks.length },
                { title: "Pending", value: tasks.filter((t) => t.status === "pending").length },
                { title: "In Progress", value: tasks.filter((t) => t.status === "in-progress").length },
                { title: "Completed", value: tasks.filter((t) => t.status === "completed").length },
              ].map((card, index) => (
                <div key={index} className="col-md-3 col-6">
                  <div
                    className="card text-white shadow-lg"
                    style={{
                      background: "rgba(255,255,255,0.15)",
                      backdropFilter: "blur(12px)",
                      borderRadius: "20px",
                      border: "1px solid rgba(255,255,255,0.2)",
                      transition: "transform 0.2s ease, box-shadow 0.2s ease",
                    }}
                  >
                    <div className="card-body">
                      <h6>{card.title}</h6>
                      <h3>{card.value}</h3>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Filter + Add Task */}
            <div className="d-flex justify-content-between align-items-center mb-3">
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="form-select"
                style={{
                  maxWidth: "200px",
                  borderRadius: "12px",
                  background: "rgba(14, 52, 110, 0.76)",
                  color: "#fff",
                  backdropFilter: "blur(12px)",
                  padding: "0.5rem 0.75rem",
                }}
              >
                <option value="">All Status</option>
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>

              <button
                className="btn fw-bold"
                style={{
                  borderRadius: "12px",
                  background: "linear-gradient(135deg, #4DA8FF, #0A2B5B)",
                  color: "white",
                  padding: "10px 20px",
                  border: "none",
                }}
                onClick={() => setShowTaskModal(true)}
              >
                + Add Task
              </button>
            </div>

            {/* Task Table */}
            <div
              className="card shadow-lg border-0"
              style={{
                borderRadius: "20px",
                background: "rgba(255,255,255,0.15)",
                backdropFilter: "blur(12px)",
                overflow: "hidden",
              }}
            >
              <div
                className="px-4 py-3 fw-bold text-white"
                style={{
                  background: "rgba(255,255,255,0.1)",
                }}
              >
                Task List
              </div>
              <div className="card-body p-0">
                <TaskTable tasks={tasks} refresh={fetchTasks} onEdit={handleEditClick} />
              </div>
            </div>
          </>
        )}

        {activeNav === "Team" && (
          <TeamPage />
        )}
      </main>

      {/* Modals */}
      <TaskForm
        show={showTaskModal}
        onClose={() => setShowTaskModal(false)}
        onSave={handleSaveTask}
        refresh={fetchTasks}
      />
      {selectedTask && (
        <EditTaskForm
          show={showEditModal}
          task={selectedTask}
          onClose={() => setShowEditModal(false)}
          onSave={handleSaveTask}
        />
      )}
    </div>
  );
}
