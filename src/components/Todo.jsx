import React, { useEffect, useRef, useState } from "react";
import todo_icon from "../assets/todo_icon.png";
import TodoItems from "./TodoItems";
import EditTodo from "./EditTodo";

const Todo = () => {
  const [toDoList, setTodoList] = useState(
    localStorage.getItem("todos")
      ? JSON.parse(localStorage.getItem("todos"))
      : []
  );

  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({ id: null, text: "" });
  const inputRef = useRef();

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(toDoList));
  }, [toDoList]);

  const add = () => {
    const inputText = inputRef.current.value.trim();
    if (inputText === "") return;

    const newTodo = {
      id: Date.now(),
      text: inputText,
      isCompleted: false,
    };

    setTodoList((prev) => [...prev, newTodo]);
    inputRef.current.value = "";
  };

  const deleteTodo = (id) => {
    setTodoList((prev) => prev.filter((todo) => todo.id !== id));
  };

  const markCompleted = (id) => {
    setTodoList((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo
      )
    );
  };

  // Open modal
  const openModal = (id, currentText) => {
    setEditData({ id, text: currentText });
    setIsEditing(true);
  };

  // Save from modal
  const saveEdit = (id, newText) => {
    setTodoList((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, text: newText } : todo))
    );
    setIsEditing(false);
  };

  return (
    <div className="bg-white place-self-center w-11/12 max-w-md flex flex-col p-7 min-h-[550px] rounded-xl">
      <div className="flex items-center mt-7 gap-2">
        <img className="w-8" src={todo_icon} alt="todo_icon" />
        <h1 className="text-3xl font-semibold">To-Do List</h1>
      </div>

      {/* Input bar */}
      <div className="flex items-center my-7 bg-gray-200 rounded-full">
        <input
          className="bg-transparent border-0 outline-none flex-1 h-14 pl-6 placeholder:text-slate-600"
          type="text"
          placeholder="Add your task"
          ref={inputRef}
        />
        <button
          onClick={add}
          className="border-none rounded-full bg-red-600 w-32 h-14  hover:bg-red-500 text-white text-lg font-medium cursor-pointer"
        >
          ADD +
        </button>
      </div>

      {/* List */}
      <div>
        {toDoList.map((item) => (
          <TodoItems
            key={item.id}
            text={item.text}
            id={item.id}
            isCompleted={item.isCompleted}
            deleteTodo={deleteTodo}
            markCompleted={markCompleted}
            openModal={openModal}
          />
        ))}
      </div>

      {isEditing && (
        <EditTodo
          id={editData.id}
          currentText={editData.text}
          onSave={saveEdit}
          onCancel={() => setIsEditing(false)}
        />
      )}
    </div>
  );
};

export default Todo;
