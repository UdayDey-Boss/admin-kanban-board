import { useState } from "react";
import { FaCalendarAlt, FaUser } from "react-icons/fa";

function TaskModal(props) {
  const editingTask = props.editingTask;

  let startTitle = "";
  let startPriority = "medium";
  let startStatus = "todo";
  let startDate = "";
  let taskId = null;
  let modalTitle = "Add New Task";
  let buttonText = "Create Task";

  if (editingTask !== null) {
    startTitle = editingTask.title;
    startPriority = editingTask.priority;
    startStatus = editingTask.status;

    if (editingTask.date) {
      startDate = editingTask.date;
    } else {
      startDate = "";
    }

    taskId = editingTask.id;
    modalTitle = "Edit Task";
    buttonText = "Update Task";
  }

  const [title, setTitle] = useState(startTitle);
  const [priority, setPriority] = useState(startPriority);
  const [status, setStatus] = useState(startStatus);
  const [date, setDate] = useState(startDate);

  function handleSubmit(e) {
    e.preventDefault();
    if (title === "") {
      alert("Title cannot be empty");
      return;
    }

    let finalDate = date;
    if (finalDate === "") {
      finalDate = "No Date";
    }
    props.onSave({
      id: taskId,
      title: title,
      priority: priority,
      status: status,
      date: finalDate,
    });
  }

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">{modalTitle}</h2>
          <button
            onClick={props.onClose}
            className="text-gray-400 hover:text-gray-700 text-xl"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={title}
              onChange={function (e) {
                setTitle(e.target.value);
              }}
              className="w-full border border-gray-200 bg-gray-50 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Task title"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Description
            </label>
            <textarea
              className="w-full border border-gray-200 bg-gray-50 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Description"
              rows="2"
            ></textarea>
          </div>

          <div className="flex gap-4 mb-4">
            <div className="flex-1">
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Status
              </label>
              <select
                value={status}
                onChange={function (e) {
                  setStatus(e.target.value);
                }}
                className="w-full border border-gray-200 bg-gray-50 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="todo">Todo</option>
                <option value="inprogress">In Progress</option>
                <option value="review">Review</option>
                <option value="done">Done</option>
              </select>
            </div>

            <div className="flex-1">
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Priority
              </label>
              <select
                value={priority}
                onChange={function (e) {
                  setPriority(e.target.value);
                }}
                className="w-full border border-gray-200 bg-gray-50 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>

          <div className="flex gap-4 mb-6">
            <div className="flex-1">
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Due Date
              </label>
              <div className="relative">
                <FaCalendarAlt className="absolute left-4 top-4 text-gray-400" />
                <input
                  type="date"
                  value={date}
                  onChange={function (e) {
                    setDate(e.target.value);
                  }}
                  className="w-full border border-gray-200 bg-gray-50 p-3 pl-10 rounded-xl focus:outline-none text-gray-700"
                />
              </div>
            </div>
            <div className="flex-1">
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Assignee
              </label>
              <div className="relative">
                <FaUser className="absolute left-4 top-4 text-gray-400" />
                <input
                  type="text"
                  defaultValue="Uday Dey"
                  readOnly
                  className="w-full border border-gray-200 bg-gray-50 p-3 pl-10 rounded-xl focus:outline-none text-gray-500"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
            <button
              type="button"
              onClick={props.onClose}
              className="px-6 py-2.5 text-gray-600 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 transition font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition font-medium shadow-sm"
            >
              {buttonText}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default TaskModal;
