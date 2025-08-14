import React from "react";
import tick from "../assets/tick.png";
import not_tick from "../assets/not_tick.png";
import delete_icon from "../assets/delete.png";
import edit from "../assets/edit.png";

const TodoItems = ({
  text,
  id,
  isCompleted,
  deleteTodo,
  markCompleted,
  openModal,
}) => {
  return (
    <div className="flex items-center my-3 gap-2">
      <div
        onClick={() => markCompleted(id)}
        className="flex flex-1 items-center cursor-pointer"
      >
        <img
          src={isCompleted ? tick : not_tick}
          alt="Tick-Icon"
          className="w-7"
        />
        <p
          className={`ml-4 text-[17px] ${
            isCompleted ? "line-through decoration-2" : ""
          }`}
        >
          {text}
        </p>
      </div>

      <img
        src={edit}
        className="w-4 h-4 cursor-pointer"
        alt="edit-icon"
        onClick={() => openModal(id, text)}
      />

      <img
        src={delete_icon}
        alt="delete-icon"
        className="w-4 h-4 cursor-pointer"
        onClick={() => deleteTodo(id)}
      />
    </div>
  );
};

export default TodoItems;
