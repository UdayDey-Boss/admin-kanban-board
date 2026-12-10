import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { FaEdit, FaTrash } from "react-icons/fa";

function TaskCard(props) {
  const task = props.task;

  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition: transition,
  };

  let borderClass = "border-l-4 border-gray-300";
  if (task.priority === "high") {
    borderClass = "border-l-4 border-red-500";
  }
  if (task.priority === "medium") {
    borderClass = "border-l-4 border-yellow-500";
  }
  if (task.priority === "low") {
    borderClass = "border-l-4 border-green-500";
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={
        "bg-white p-4 rounded shadow-sm border border-gray-200 mb-3 " +
        borderClass
      }
    >
      <div className="flex justify-between items-start mb-2">
        <h4 className="text-sm font-semibold text-gray-800">{task.title}</h4>

        <span
          {...attributes}
          {...listeners}
          className="cursor-grab text-gray-400 hover:text-gray-700 px-2"
        >
          ⋮⋮
        </span>
      </div>

      <div className="flex justify-between items-center mt-3">
        <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded">
          {task.priority}
        </span>

        <div className="flex gap-2">
          <button
            onClick={function () {
              props.onEdit(task);
            }}
            className="text-blue-500 hover:text-blue-700 p-1"
          >
            <FaEdit />
          </button>
          <button
            onClick={function () {
              props.onDelete(task.id);
            }}
            className="text-red-500 hover:text-red-700 p-1"
          >
            <FaTrash />
          </button>
        </div>
      </div>
    </div>
  );
}

export default TaskCard;
