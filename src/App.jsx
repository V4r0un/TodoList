import React, { useState, useEffect } from "react";
import "./App.css";
import { FaEdit, FaSearch, FaMoon, FaSun } from "react-icons/fa";
import { AiFillDelete } from "react-icons/ai";
import { v4 as uuidv4 } from "uuid";

const STORAGE_KEY = "todos";
const DARK_MODE_KEY = "darkMode";

const App = () => {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const [showFinished, setShowFinished] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterPriority, setFilterPriority] = useState("all");
  const [editingId, setEditingId] = useState(null);
  const [darkMode, setDarkMode] = useState(false);
  
  // Bonus: New states for bonus features
  const [category, setCategory] = useState("personal");
  const [priority, setPriority] = useState("medium");
  const [dueDate, setDueDate] = useState("");

  // Load from Local Storage on mount
  useEffect(() => {
    const savedTodos = localStorage.getItem(STORAGE_KEY);
    const savedDarkMode = localStorage.getItem(DARK_MODE_KEY);
    
    if (savedTodos) {
      try {
        setTodos(JSON.parse(savedTodos));
      } catch (error) {
        console.error("Error loading todos:", error);
      }
    }
    
    if (savedDarkMode) {
      setDarkMode(JSON.parse(savedDarkMode));
    }
  }, []);

  // Save to Local Storage whenever todos change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  // Save dark mode preference
  useEffect(() => {
    localStorage.setItem(DARK_MODE_KEY, JSON.stringify(darkMode));
  }, [darkMode]);

  const toggleFinished = () => {
    setShowFinished(!showFinished);
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const handleInputChange = (e) => {
    setTodo(e.target.value);
  };

  const handleEdit = (id) => {
    const todoToEdit = todos.find((i) => i.id === id);
    if (todoToEdit) {
      setTodo(todoToEdit.todo);
      setCategory(todoToEdit.category || "personal");
      setPriority(todoToEdit.priority || "medium");
      setDueDate(todoToEdit.dueDate || "");
      setEditingId(id);
    }
  };

  const handleDelete = (id) => {
    const updatedTodos = todos.filter((item) => item.id !== id);
    setTodos(updatedTodos);
  };

  const handleAdd = () => {
    if (todo.trim() === "") {
      alert("Please enter a task!");
      return;
    }

    if (editingId) {
      // Update existing todo
      const updatedTodos = todos.map((item) =>
        item.id === editingId
          ? {
              ...item,
              todo,
              category,
              priority,
              dueDate,
            }
          : item
      );
      setTodos(updatedTodos);
      setEditingId(null);
    } else {
      // Add new todo
      setTodos([
        ...todos,
        {
          id: uuidv4(),
          todo,
          isCompleted: false,
          category,
          priority,
          dueDate,
        },
      ]);
    }

    // Reset form
    setTodo("");
    setCategory("personal");
    setPriority("medium");
    setDueDate("");
  };

  const handleCheckBox = (e) => {
    const id = e.target.name;
    const updatedTodos = todos.map((item) =>
      item.id === id ? { ...item, isCompleted: !item.isCompleted } : item
    );
    setTodos(updatedTodos);
  };

  // Filter and search todos
  const filteredTodos = todos.filter((item) => {
    const matchesSearch = item.todo
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesFinished = showFinished || !item.isCompleted;
    const matchesCategory =
      filterCategory === "all" || item.category === filterCategory;
    const matchesPriority =
      filterPriority === "all" || item.priority === filterPriority;

    return matchesSearch && matchesFinished && matchesCategory && matchesPriority;
  });

  // Calculate statistics
  const completedCount = todos.filter((item) => item.isCompleted).length;
  const pendingCount = todos.filter((item) => !item.isCompleted).length;
  const totalCount = todos.length;

  const bgColor = darkMode ? "bg-gray-900" : "bg-gradient-to-br from-violet-50 to-blue-50";
  const textColor = darkMode ? "text-white" : "text-gray-800";
  const cardBg = darkMode ? "bg-gray-800" : "bg-white";
  const inputBg = darkMode ? "bg-gray-700 text-white" : "bg-white text-gray-800";
  const borderColor = darkMode ? "border-gray-600" : "border-gray-200";

  return (
    <div className={`${bgColor} ${textColor} min-h-screen transition-colors duration-300`}>
      {/* Header with Dark Mode Toggle */}
      <div className={`${cardBg} shadow-lg border-b ${borderColor}`}>
        <div className="container mx-auto px-4 py-6 flex justify-between items-center">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-violet-600 to-blue-600 bg-clip-text text-transparent">
            Task Manager
          </h1>
          <button
            onClick={toggleDarkMode}
            className={`p-3 rounded-full ${
              darkMode
                ? "bg-yellow-400 text-gray-900"
                : "bg-gray-800 text-yellow-400"
            } transition-colors`}
          >
            {darkMode ? <FaSun size={20} /> : <FaMoon size={20} />}
          </button>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Statistics Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div
            className={`${cardBg} p-6 rounded-lg shadow-md border-l-4 border-blue-500`}
          >
            <p className="text-gray-500 dark:text-gray-400">Total Tasks</p>
            <p className="text-3xl font-bold text-blue-600">{totalCount}</p>
          </div>
          <div
            className={`${cardBg} p-6 rounded-lg shadow-md border-l-4 border-green-500`}
          >
            <p className="text-gray-500 dark:text-gray-400">Completed</p>
            <p className="text-3xl font-bold text-green-600">{completedCount}</p>
          </div>
          <div
            className={`${cardBg} p-6 rounded-lg shadow-md border-l-4 border-orange-500`}
          >
            <p className="text-gray-500 dark:text-gray-400">Pending</p>
            <p className="text-3xl font-bold text-orange-600">{pendingCount}</p>
          </div>
        </div>

        {/* Add Todo Section */}
        <div
          className={`${cardBg} rounded-lg shadow-lg p-8 mb-8 border ${borderColor}`}
        >
          <h2 className="text-2xl font-bold mb-6">
            {editingId ? "Edit Task" : "Add a New Task"}
          </h2>

          <div className="space-y-4">
            {/* Task Input */}
            <input
              onChange={handleInputChange}
              value={todo}
              type="text"
              placeholder="Enter your task..."
              className={`w-full rounded-lg px-4 py-3 border ${borderColor} ${inputBg} focus:outline-none focus:ring-2 focus:ring-violet-500`}
            />

            {/* Bonus Features: Category, Priority, Due Date */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className={`w-full rounded-lg px-4 py-2 border ${borderColor} ${inputBg} focus:outline-none focus:ring-2 focus:ring-violet-500`}
                >
                  <option value="personal">Personal</option>
                  <option value="work">Work</option>
                  <option value="shopping">Shopping</option>
                  <option value="health">Health</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Priority</label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  className={`w-full rounded-lg px-4 py-2 border ${borderColor} ${inputBg} focus:outline-none focus:ring-2 focus:ring-violet-500`}
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Due Date</label>
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className={`w-full rounded-lg px-4 py-2 border ${borderColor} ${inputBg} focus:outline-none focus:ring-2 focus:ring-violet-500`}
                />
              </div>
            </div>

            {/* Add Button */}
            <button
              onClick={handleAdd}
              className="w-full bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-700 hover:to-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-200 transform hover:scale-105"
            >
              {editingId ? "Update Task" : "Add Task"}
            </button>

            {editingId && (
              <button
                onClick={() => {
                  setEditingId(null);
                  setTodo("");
                  setCategory("personal");
                  setPriority("medium");
                  setDueDate("");
                }}
                className="w-full bg-gray-400 hover:bg-gray-500 text-white font-bold py-2 px-4 rounded-lg transition-all"
              >
                Cancel Edit
              </button>
            )}
          </div>
        </div>

        {/* Search and Filter Section */}
        <div className={`${cardBg} rounded-lg shadow-lg p-6 mb-8 border ${borderColor}`}>
          <div className="space-y-4">
            {/* Search Bar */}
            <div className="relative">
              <FaSearch className="absolute left-4 top-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search tasks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full rounded-lg px-12 py-3 border ${borderColor} ${inputBg} focus:outline-none focus:ring-2 focus:ring-violet-500`}
              />
            </div>

            {/* Filter Options */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Filter by Category
                </label>
                <select
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className={`w-full rounded-lg px-4 py-2 border ${borderColor} ${inputBg} focus:outline-none focus:ring-2 focus:ring-violet-500`}
                >
                  <option value="all">All Categories</option>
                  <option value="personal">Personal</option>
                  <option value="work">Work</option>
                  <option value="shopping">Shopping</option>
                  <option value="health">Health</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Filter by Priority
                </label>
                <select
                  value={filterPriority}
                  onChange={(e) => setFilterPriority(e.target.value)}
                  className={`w-full rounded-lg px-4 py-2 border ${borderColor} ${inputBg} focus:outline-none focus:ring-2 focus:ring-violet-500`}
                >
                  <option value="all">All Priorities</option>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>

              <div className="flex items-end">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showFinished}
                    onChange={toggleFinished}
                    className="w-4 h-4 cursor-pointer"
                  />
                  <span>Show Completed Tasks</span>
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Tasks List Section */}
        <div className={`${cardBg} rounded-lg shadow-lg p-8 border ${borderColor}`}>
          <h2 className="text-2xl font-bold mb-6">Your Tasks</h2>

          {filteredTodos.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">
                {todos.length === 0
                  ? "No tasks yet. Add one to get started! 🚀"
                  : "No tasks match your filters. ✨"}
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredTodos.map((item) => (
                <div
                  key={item.id}
                  className={`flex flex-col md:flex-row md:items-center md:justify-between p-4 rounded-lg border-l-4 ${
                    item.isCompleted
                      ? `border-gray-400 ${darkMode ? "bg-gray-700" : "bg-gray-100"}`
                      : item.priority === "high"
                      ? "border-red-500 bg-red-50 dark:bg-red-900/20"
                      : item.priority === "medium"
                      ? "border-orange-500 bg-orange-50 dark:bg-orange-900/20"
                      : "border-green-500 bg-green-50 dark:bg-green-900/20"
                  } transition-all hover:shadow-md`}
                >
                  <div className="flex gap-4 flex-1">
                    <input
                      type="checkbox"
                      name={item.id}
                      checked={item.isCompleted}
                      onChange={handleCheckBox}
                      className="w-5 h-5 cursor-pointer mt-1"
                    />
                    <div className="flex-1">
                      <p
                        className={`text-lg font-medium ${
                          item.isCompleted ? "line-through text-gray-500" : ""
                        }`}
                      >
                        {item.todo}
                      </p>
                      <div className="flex flex-wrap gap-2 mt-2">
                        <span className="text-xs bg-blue-200 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-3 py-1 rounded-full">
                          {item.category}
                        </span>
                        <span
                          className={`text-xs px-3 py-1 rounded-full ${
                            item.priority === "high"
                              ? "bg-red-200 dark:bg-red-900 text-red-800 dark:text-red-200"
                              : item.priority === "medium"
                              ? "bg-orange-200 dark:bg-orange-900 text-orange-800 dark:text-orange-200"
                              : "bg-green-200 dark:bg-green-900 text-green-800 dark:text-green-200"
                          }`}
                        >
                          {item.priority}
                        </span>
                        {item.dueDate && (
                          <span className="text-xs bg-purple-200 dark:bg-purple-900 text-purple-800 dark:text-purple-200 px-3 py-1 rounded-full">
                            📅 {item.dueDate}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-4 md:mt-0">
                    <button
                      onClick={() => handleEdit(item.id)}
                      className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-lg transition-colors"
                      title="Edit task"
                    >
                      <FaEdit />
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="bg-red-600 hover:bg-red-700 text-white p-3 rounded-lg transition-colors"
                      title="Delete task"
                    >
                      <AiFillDelete />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
