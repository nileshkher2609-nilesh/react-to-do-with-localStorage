import React from "react";
import TaskItem from "./TaskItem";

const TaskList = ({ tasks, toggleTask, deleteTask, handleEdit }) => {
  if (tasks.length === 0) {
    return <p className="text-center text-gray-400">No Task Yet</p>;
  }
  return (
    <div className="space-y-3">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          toggleTask={toggleTask}
          deleteTask={deleteTask}
          handleEdit={handleEdit}
        />
      ))}
    </div>
  );
};

export default TaskList;
