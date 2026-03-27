import React from "react";

const TaskModal = ({
  showPopUp,
  setShowPopUp,
  input,
  setInput,
  option,
  setOption,
  saveTask,
  editingTask,
}) => {
  if (!showPopUp) return null;
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
      <div className="bg-white p-6 rounded-lg w-80">
        <h2 className="text-lg font-semibold mb-4">Enter Your Task</h2>
        <input
          type="text"
          placeholder="Enter Task"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="border w-full p-2 mb-3 rounded"
        />
        <select
          value={option}
          onChange={(e) => setOption(e.target.value)}
          className="border w-full p-2 mb-4 rounded"
        >
          <option value="">Select Priority</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
        <div className="flex justify-end gap-2">
          <button
            onClick={() => setShowPopUp(false)}
            className="px-3 py-1 border rounded"
          >
            Cancel
          </button>
          <button
            onClick={saveTask}
            className="px-3 py-1 bg-green-500 text-white rounded"
          >
            {editingTask ? "Update" : "Submit"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskModal;
