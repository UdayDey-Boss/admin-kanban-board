import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { FaEdit, FaTrash, FaCalendarAlt } from "react-icons/fa";

function TaskCard(props) {
  const task = props.task;

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition: transition,
  };

  let borderClass = "border-t-[3px] border-t-indigo-500";
  if (task.status === "inprogress") {
    borderClass = "border-t-[3px] border-t-blue-500";
  }
  if (task.status === "review") {
    borderClass = "border-t-[3px] border-t-orange-500";
  }
  if (task.status === "done") {
    borderClass = "border-t-[3px] border-t-green-500";
  }

  let badgeClass = "bg-gray-100 text-gray-600";
  if (task.priority === "high") {
    badgeClass = "bg-red-50 text-red-600";
  }
  if (task.priority === "medium") {
    badgeClass = "bg-yellow-50 text-yellow-700";
  }
  if (task.priority === "low") {
    badgeClass = "bg-green-50 text-green-600";
  }

  let dragClass = "";
  if (isDragging === true) {
    dragClass = " opacity-50 shadow-lg scale-105";
  }

  let displayDate = task.date;
  if (displayDate === undefined || displayDate === "" || displayDate === null) {
    displayDate = "No Date";
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={
        "bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-3 cursor-grab active:cursor-grabbing group transition-all " +
        borderClass +
        dragClass
      }
    >
      <div className="flex justify-between items-start mb-2">
        <h4 className="text-sm font-bold text-gray-800 line-clamp-2">
          {task.title}
        </h4>

        <div className="flex gap-2">
          <button
            onPointerDown={function (e) {
              e.stopPropagation();
            }}
            onClick={function () {
              props.onEdit(task);
            }}
            className="text-blue-500 hover:text-blue-700"
          >
            <FaEdit size={14} />
          </button>
          <button
            onPointerDown={function (e) {
              e.stopPropagation();
            }}
            onClick={function () {
              props.onDelete(task.id);
            }}
            className="text-red-500 hover:text-red-700"
          >
            <FaTrash size={14} />
          </button>
        </div>
      </div>

      <div className="flex justify-between items-center mt-3">
        <span
          className={
            "inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md " +
            badgeClass
          }
        >
          {task.priority}
        </span>

        <div className="flex items-center gap-1 text-xs text-gray-500 bg-gray-50 px-2 py-1 rounded-md">
          <FaCalendarAlt className="text-gray-400" /> <span>{displayDate}</span>
        </div>
      </div>
    </div>
  );
}

export default TaskCard;
