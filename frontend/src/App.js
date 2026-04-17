import { useEffect, useState } from "react";
import "./App.css";

function App() {
    const [task, setTask] = useState("");
    const [tasks, setTasks] = useState([]);

    const API = "http://localhost:5000/tasks";

    const fetchTasks = async () => {
        try {
            const res = await fetch(API);
            const data = await res.json();
            setTasks(data);
        } catch (err) {
            console.log("Error fetching tasks:", err);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const addTask = async () => {
        if (!task.trim()) return;

        await fetch(API, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title: task })
        });

        setTask("");
        fetchTasks();
    };

    const toggleTask = async (id) => {
        await fetch(`${API}/${id}`, {
            method: "PUT"
        });

        fetchTasks();
    };

    return (
        <div className="container">
            <h1>🚀 FocusFlow</h1>

            <div>
                <input
                    value={task}
                    onChange={(e) => setTask(e.target.value)}
                    placeholder="Enter task"
                />
                <button onClick={addTask}>Add Task</button>
            </div>

            <ul>
                {tasks.map((t) => (
                    <li
                        key={t._id}
                        onClick={() => toggleTask(t._id)}
                        style={{
                            textDecoration: t.completed ? "line-through" : "none"
                        }}
                    >
                        {t.title}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default App;