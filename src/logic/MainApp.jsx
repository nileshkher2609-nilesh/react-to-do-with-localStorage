import React from "react";
import { useState, useEffect } from "react";
import AddButton from "../components/AddButton";
import TaskList from "../components/TaskList";
import TaskModal from "../components/TaskModal";
const MainApp = () => {
  const [showPopUp, setShowPopUp] = useState(false);
  const [input, setInput] = useState("");
  const [option, setOption] = useState("");
  const [editingTask, setEditingTask] = useState(null);
  const [tasks, setTasks] = useState(()=>{
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) :[]
  });

  const saveTask = () => {
    if (!input.trim()) return;

    if (editingTask) {
      setTasks(
        tasks.map((task) =>
          task.id === editingTask.id
            ? { ...task, text: input, priority: option }
            : task,
        ),
      );
    } else {
      setTasks([
        ...tasks,
        {
          id: Date.now(),
          text: input,
          completed: false,
          priority: option,
        },
      ]);
    }
    setInput("");
    setOption("");
    setEditingTask(null);
    setShowPopUp(false);
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    setInput(task.text);
    setOption(task.priority || "");
    setShowPopUp(true);
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };
 
  const deleteTask = (id) => {
    setTasks(tasks.filter((task)=> task.id !==id))
  }
  useEffect(()=>{
    localStorage.setItem("tasks",JSON.stringify(tasks))
  },[tasks])
  return (
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-500 via-pink-500 to-red-500">
     <div className="bg-white w-full max-w-md rounded-xl shadow-lg p-6">
       <h1 className="text-2xl font-semibold text-center mb-6">
        📝 My Todo List
       </h1>
       <AddButton onClick ={() => setShowPopUp(true)}/>

        <TaskList
        tasks = {tasks}
        toggleTask= {toggleTask}
        deleteTask = {deleteTask}
        handleEdit = {handleEdit}
        />

        <TaskModal
        showPopUp = {showPopUp}
        setShowPopUp = {setShowPopUp}
        input = {input}
        setInput = {setInput}
        option = {option}
        setOption = {setOption}
        saveTask = {saveTask}
        editingTask = {editingTask}
        />
     </div>

  </div>

);
};

export default MainApp;
