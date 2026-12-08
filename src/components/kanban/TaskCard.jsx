import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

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
      {...attributes}
      {...listeners}
      className={
        "bg-white p-4 rounded shadow-sm border border-gray-200 mb-3 cursor-grab " +
        borderClass
      }
    >
      <h4 className="text-sm font-semibold text-gray-800">{task.title}</h4>
      <span className="inline-block mt-2 text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded">
        {task.priority} priority
      </span>
    </div>
  );
}

export default TaskCard;
