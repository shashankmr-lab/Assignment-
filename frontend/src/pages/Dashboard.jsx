import axios from "axios";
import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState(null);

  const token = localStorage.getItem("token");

  const data = [
    { name: "Mon", tasks: Math.floor(Math.random() * 10) },
    { name: "Tue", tasks: Math.floor(Math.random() * 10) },
    { name: "Wed", tasks: Math.floor(Math.random() * 10) },
    { name: "Thu", tasks: Math.floor(Math.random() * 10) },
    { name: "Fri", tasks: Math.floor(Math.random() * 10) },
    { name: "Sat", tasks: Math.floor(Math.random() * 10) },
    { name: "Sun", tasks: Math.floor(Math.random() * 10) },
  ];

  // Fetch Tasks

  
  const fetchTasks = async () => {
    const res = await axios.get("http://localhost:5000/api/tasks", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Add or Update Task


  const handleSubmit = async () => {
    try {
      if (editingId) {
        await axios.put(
          `http://localhost:5000/api/tasks/${editingId}`,
          { title, description },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setEditingId(null);
      } else {
        await axios.post(
          "http://localhost:5000/api/tasks",
          { title, description },
          { headers: { Authorization: `Bearer ${token}` } }
        );
      }

      setTitle("");
      setDescription("");
      fetchTasks();
    } catch (err) {
      console.log(err);
    }
  };

  // Delete Task


  const deleteTask = async (id) => {
    confirm(`Are you sure you don't want this task!`);
    await axios.delete(`http://localhost:5000/api/tasks/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchTasks();
  };

  // Edit Task

  const editTask = (task) => {
    setTitle(task.title);
    setDescription(task.description);
    setEditingId(task._id);
  };

  return (
    <div>   <div className="min-h-screen bg-gray-100 flex">

      {/* Sidebar */}


      <div className="hidden md:flex flex-col w-64 bg-indigo-700 text-white p-6">
        <h1 className="text-2xl font-bold mb-10">Task Manager</h1>
        <nav className="space-y-4">
          <p className="hover:bg-indigo-600 p-2 rounded cursor-pointer">Dashboard</p>
          <p className="hover:bg-indigo-600 p-2 rounded cursor-pointer">Tasks</p>
          <p className="hover:bg-indigo-600 p-2 rounded cursor-pointer">Settings</p>
        </nav>
      </div>

      {/* Main Content */}

      {/* Top Navbar */}

      <div className="flex-1 p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-semibold text-gray-800">Dashboard</h2>
          <button
            onClick={() => {
              localStorage.removeItem("token");
              window.location.href = "/";
            }}
            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>


        {/* Analytics Section */}


        <div className="bg-white p-6 rounded-2xl shadow-md mb-8">
          <h3 className="text-xl font-semibold mb-4">Weekly Task Activity</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="tasks" stroke="#6366f1" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Task Section */}


        {/* Add Task Section */}


        <div className="bg-white p-6 rounded-xl shadow-md mb-8">
          <h2 className="text-xl font-semibold mb-4">
            {editingId ? "Edit Task" : "Add New Task"}
          </h2>

          <div className="grid md:grid-cols-2 gap-4">
            <input
              className="border p-3 rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
              placeholder="Task Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <input
              className="border p-3 rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
              placeholder="Task Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <button
            onClick={handleSubmit}
            disabled={title.length <= 3}
            className="mt-4 bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition"
          >
            {editingId ? "Update Task" : "Add Task"}
          </button>
        </div>

        {/* Task List */}


        <div>
          <h2 className="text-xl font-semibold mb-4">Your Tasks</h2>

          {tasks.length === 0 ? (
            <p className="text-gray-500">No tasks yet</p>
          ) : (
            <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tasks.map((task) => (
                <div
                  key={task._id}
                  className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition"
                >
                  <h3 className="text-lg font-bold text-indigo-700 mb-2">
                    {task.title}
                  </h3>
                  <p className="text-gray-600 mb-4">{task.description}</p>

                  <div className="flex justify-between">
                    <button
                      onClick={() => editTask(task)}
                      className="bg-yellow-400 px-3 py-1 rounded text-white hover:bg-yellow-500"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => deleteTask(task._id)}
                      className="bg-red-500 px-3 py-1 rounded text-white hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>




      </div>
    </div></div>
  );
}
