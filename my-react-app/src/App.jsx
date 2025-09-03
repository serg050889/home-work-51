import React, { useState } from "react";
import TaskList from "./components/TaskList";
import ToastNotification from "./components/ToastNotification";
import IdleTimerComponent from "./components/IdleTimerComponent";

function App() {
    const [tasks, setTasks] = useState([]);

    const addTask = (task) => {
        setTasks([...tasks, { text: task, done: false }]);
    };

    const toggleTask = (index) => {
        const updatedTasks = [...tasks];
        updatedTasks[index].done = !updatedTasks[index].done;
        setTasks(updatedTasks);
    };

    return (
        <div className="p-6 max-w-2xl mx-auto">
            <h1 className="text-2xl font-bold mb-4">📋 Task Manager</h1>
            <TaskList tasks={tasks} addTask={addTask} toggleTask={toggleTask} />
            <ToastNotification />
            <IdleTimerComponent />
        </div>
    );
}

export default App;