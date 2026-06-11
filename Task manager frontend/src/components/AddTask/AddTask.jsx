import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../../api/api";
import 'bootstrap/dist/css/bootstrap.min.css';

function AddTask() {
    const navigate = useNavigate();
    const { id } = useParams();

    const isEdit = id !== undefined;

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // 🔹 Load existing task if editing
    useEffect(() => {
        if (isEdit) {
            fetchTask();
        }
    }, [id]);

    const fetchTask = async () => {
        try {
            setLoading(true);
            console.log("Fetching task with ID:", id);
            const response = await API.get(`/tasks/${id}`);
            console.log("Task fetched successfully:", response.data);
            setTitle(response.data.title);
            setDescription(response.data.description);
            setLoading(false);
        } catch (err) {
            console.error("Error fetching task:", err.response?.data || err.message);
            setError("Failed to load task");
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!title.trim()) {
            setError("Title is required");
            return;
        }

        try {
            setLoading(true);
            setError("");

            const taskData = { title: title.trim(), description: description.trim() };

            if (isEdit) {
                // Update existing task
                await API.put(`/tasks/${id}`, taskData);
            } else {
                // Create new task
                await API.post("/tasks", taskData);
            }

            // Navigate back to tasks page
            navigate("/tasks");
        } catch (err) {
            console.error("Error saving task", err);
            setError("Failed to save task");
            setLoading(false);
        }
    };

    if (loading && isEdit) {
        return (
            <div className="container mt-5 text-center">
                <div className="spinner-border" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        );
    }

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="card">
                        <div className="card-header">
                            <h3 className="card-title mb-0">
                                {isEdit ? "Edit Task" : "Add New Task"}
                            </h3>
                        </div>
                        <div className="card-body">
                            {error && (
                                <div className="alert alert-danger" role="alert">
                                    {error}
                                </div>
                            )}

                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label htmlFor="title" className="form-label">
                                        Title <span className="text-danger">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="title"
                                        value={title}
                                        onChange={(e) => setTitle(e.target.value)}
                                        placeholder="Enter task title"
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label htmlFor="description" className="form-label">
                                        Description
                                    </label>
                                    <textarea
                                        className="form-control"
                                        id="description"
                                        rows="4"
                                        value={description}
                                        onChange={(e) => setDescription(e.target.value)}
                                        placeholder="Enter task description"
                                    />
                                </div>

                                <div className="d-flex gap-2">
                                    <button
                                        type="submit"
                                        className="btn btn-primary flex-fill"
                                        disabled={loading}
                                    >
                                        {loading ? (
                                            <>
                                                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                                {isEdit ? "Updating..." : "Adding..."}
                                            </>
                                        ) : (
                                            isEdit ? "Update Task" : "Add Task"
                                        )}
                                    </button>

                                    <button
                                        type="button"
                                        className="btn btn-secondary"
                                        onClick={() => navigate("/tasks")}
                                        disabled={loading}
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AddTask;