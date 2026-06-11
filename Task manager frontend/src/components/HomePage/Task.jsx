import React from "react";
import "./Task.css";
import API from "../../api/api";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from "../Navbar/Navbar";

function Task() {

    const [tasks, setTasks] = useState([]);
    const navigate = useNavigate();
    const uname = localStorage.getItem("username");

    // use effect will fetch the tasks as soon as the component/page loads
    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            const response = await API.get("/tasks");
            setTasks(response.data); 
        } catch (error) {
            console.error("error while fetching the tasks", error);
        }
    }

    const handleAddTask = () => {
        navigate("/tasks/add");
    }

    const handleEditTask = (taskId) => {
        navigate(`/tasks/edit/${taskId}`);
    }

    const handleDelete = async (taskId) => {
        await API.delete(`/tasks/${taskId}`);
        fetchTasks();
        navigate("/tasks");
    }

    const handleLogout = () => {
        localStorage.removeItem("token"); 
        navigate("/");
    }

    const handleToggle = async (taskId) => {
        await API.put(`/tasks/${taskId}/toggle`);
        fetchTasks();
    }

    return (
        <div className="task-container">
            {/* Navbar
            <nav className="navbar">
                <div className="navbar-content">
                    <h1 className="navbar-title">📝 Task Manager</h1>
                    <button className="logout-btn" onClick={handleLogout}>Logout</button>
                </div>
            </nav> */}
            <Navbar />

            {/* Main Content */}
            <div className="main-content">
                <div className="welcome-section">
                    <h2 className="welcome-heading">Hi, {uname}</h2>
                    <button className="btn btn-primary add-task-btn" onClick={handleAddTask}>+ Add Task</button>
                </div>

                <div className="tasks-list">
                    {tasks.length === 0 ? (
                        <p className="no-tasks">No tasks yet. Create one to get started!</p>
                    ) : (
                        tasks.map((task) => (
                            <div key={task.id} className="task-item">
                                <input 
                                    type="checkbox" 
                                    className="task-checkbox"
                                    id={`task-${task.id}`}
                                    checked={task.completed}
                                    onChange={() => handleToggle(task.id)}
                                />
                                <label htmlFor={`task-${task.id}`} className={`task-title ${task.completed ? "completed-task" : ""}`}>
                                    {task.title}
                                </label>
                                <div className="task-actions">
                                    <button 
                                        className="task-edit-btn" 
                                        onClick={() => handleEditTask(task.id)}
                                        title="Edit task"
                                    >
                                        ✏️
                                    </button>
                                    <button 
                                        className="task-delete-btn" 
                                        onClick={() => handleDelete(task.id)}
                                        title="Delete task"
                                    >
                                        🗑️
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}

export default Task;
