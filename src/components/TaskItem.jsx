import React from "react";

const TaskItem = ({ task, toggleTask, deleteTask, handleEdit }) => {
  const getPriorityStyle = () => {
    if (task.completed) return "line-through text-gray-400";
    if (task.priority === "High") return "text-red-500 font-bold";
    if (task.priority === "Medium") return "text-blue-500 font-bold";
    if (task.priority === "Low") return "text-green-500 font-bold";
    return "";
  };
  return (
    <div className="flex items-center justify-between bg-gray-50 p-3 rounded-lg border">
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleTask(task.id)}
        />
        <span className={getPriorityStyle()}>{task.text}</span>
      </div>
      <div className="flex space-x-3 ">
        <button
          onClick={() => handleEdit(task)}
          className="text-blue-500 hover:underline"
        >
          Edit
        </button>
        <button
          onClick={() => deleteTask(task.id)}
          className="text-red-500 hover:underline"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
