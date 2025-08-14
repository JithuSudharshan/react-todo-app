import { useRef } from "react";

const EditTodo = ({ id, currentText, onSave, onCancel }) => {
  const editRef = useRef();

  const saveEdit = () => {
    const updatedText = editRef.current.value.trim();
    if (updatedText) {
      onSave(id, updatedText);
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg w-80 animate-scaleIn">
        <h2 className="text-lg font-semibold mb-4">Edit Todo</h2>

        <input
          type="text"
          defaultValue={currentText}
          placeholder="Update your task"
          className="border border-gray-300 rounded-md w-full px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
          ref={editRef}
        />

        <div className="flex justify-end gap-2">
          <button
            onClick={onCancel}
            className="px-4 py-2 bg-gray-300 rounded-md hover:bg-gray-400"
          >
            Cancel
          </button>
          <button
            onClick={saveEdit}
            className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-500"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditTodo;
