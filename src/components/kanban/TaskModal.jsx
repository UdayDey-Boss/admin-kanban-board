import { useState } from "react";

function TaskModal(props) {
  const editingTask = props.editingTask;

  const [title, setTitle] = useState(editingTask ? editingTask.title : "");
  const [priority, setPriority] = useState(
    editingTask ? editingTask.priority : "medium",
  );
  const [status, setStatus] = useState(
    editingTask ? editingTask.status : "todo",
  );

  function handleSubmit(e) {
    e.preventDefault();
    if (title === "") {
      alert("Title cannot be empty");
      return;
    }

    props.onSave({
      id: editingTask ? editingTask.id : null,
      title: title,
      priority: priority,
      status: status,
    });
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6">
        <h2 className="text-xl font-bold mb-4">
          {editingTask ? "Edit Task" : "Create New Task"}
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Title
            </label>
            <input
              type="text"
              value={title}
              onChange={function (e) {
                setTitle(e.target.value);
              }}
              className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:border-blue-500"
              placeholder="Enter task title"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Priority
            </label>
            <select
              value={priority}
              onChange={function (e) {
                setPriority(e.target.value);
              }}
              className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:border-blue-500"
            >
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Status
            </label>
            <select
              value={status}
              onChange={function (e) {
                setStatus(e.target.value);
              }}
              className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:border-blue-500"
            >
              <option value="todo">To Do</option>
              <option value="inprogress">In Progress</option>
              <option value="review">Review</option>
              <option value="done">Done</option>
            </select>
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={props.onClose}
              className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Save Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default TaskModal;
