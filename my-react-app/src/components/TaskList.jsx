import React, { useState } from "react";
import { FaCheckCircle, FaTrashAlt, FaPlus } from "react-icons/fa";
import { toast } from "react-toastify";
import Button from "./Button";

function TaskList({ tasks, addTask, toggleTask }) {
    const [newTask, setNewTask] = useState("");

    const handleAdd = () => {
        if (!newTask.trim()) {
            toast.error("Завдання не може бути порожнім!");
            return;
        }
        addTask(newTask);
        toast.success("Завдання додано!");
        setNewTask("");
    };

    return (
        <div>
            <div className="flex gap-2 mb-4">
                <input
                    type="text"
                    value={newTask}
                    onChange={(e) => setNewTask(e.target.value)}
                    className="border rounded p-2 flex-grow"
                    placeholder="Введіть завдання..."
                />
                <Button text="Додати" Icon={FaPlus} onClick={handleAdd} />
            </div>

            <ul className="space-y-2">
                {tasks.map((task, i) => (
                    <li
                        key={i}
                        className={`flex justify-between items-center p-2 border rounded ${
                            task.done ? "bg-green-100" : "bg-gray-100"
                        }`}
                    >
            <span
                className={`cursor-pointer ${task.done ? "line-through" : ""}`}
                onClick={() => {
                    toggleTask(i);
                    toast.info(`Статус завдання змінено: ${task.text}`);
                }}
            >
              {task.text}
            </span>
                        <FaCheckCircle
                            className={`cursor-pointer ${
                                task.done ? "text-green-600" : "text-gray-400"
                            }`}
                            onClick={() => toggleTask(i)}
                        />
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default TaskList;