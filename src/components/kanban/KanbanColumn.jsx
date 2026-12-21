import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import TaskCard from "./TaskCard";
import { FaPlus } from "react-icons/fa";

function KanbanColumn(props) {
  const { setNodeRef, isOver } = useDroppable({ id: props.id });

  let taskIds = [];
  for (let i = 0; i < props.tasks.length; i++) {
    taskIds.push(props.tasks[i].id);
  }

  let headerColor = "bg-indigo-50 text-indigo-700";
  let dotColor = "bg-indigo-500";
  if (props.id === "inprogress") {
    headerColor = "bg-blue-50 text-blue-700";
    dotColor = "bg-blue-500";
  }
  if (props.id === "review") {
    headerColor = "bg-orange-50 text-orange-700";
    dotColor = "bg-orange-500";
  }
  if (props.id === "done") {
    headerColor = "bg-green-50 text-green-700";
    dotColor = "bg-green-500";
  }

  let dropAreaClass =
    "flex-1 p-3 min-h-[400px] transition-colors rounded-b-2xl";
  if (isOver === true) {
    dropAreaClass =
      dropAreaClass +
      " bg-indigo-50/60 border-2 border-dashed border-indigo-200";
  }

  let emptyMessage = null;
  if (props.tasks.length === 0) {
    emptyMessage = (
      <p className="text-center text-xs text-gray-400 py-10 font-medium border-2 border-dashed border-gray-200 rounded-xl mt-2">
        Drop tasks here
      </p>
    );
  }

  return (
    <div className="bg-gray-50/50 rounded-2xl flex flex-col flex-1 min-w-[280px] border border-gray-100">
      <div
        className={
          headerColor +
          " px-4 py-3 rounded-t-2xl flex justify-between items-center"
        }
      >
        <div className="flex items-center gap-2">
          <span className={dotColor + " w-2.5 h-2.5 rounded-full"}></span>
          <h3 className="font-bold text-sm">{props.title}</h3>
          <span className="bg-white/50 px-2 py-0.5 rounded text-xs font-bold">
            {props.tasks.length}
          </span>
        </div>

        <button
          onClick={props.onAdd}
          className="hover:bg-white/50 p-1 rounded-md transition"
        >
          <FaPlus size={12} />
        </button>
      </div>

      <div ref={setNodeRef} className={dropAreaClass}>
        <SortableContext items={taskIds} strategy={verticalListSortingStrategy}>
          {props.tasks.map(function (task) {
            return (
              <TaskCard
                key={task.id}
                task={task}
                onEdit={props.onEdit}
                onDelete={props.onDelete}
              />
            );
          })}
        </SortableContext>
        {emptyMessage}
      </div>

      <div className="p-3">
        <button
          onClick={props.onAdd}
          className="w-full text-xs font-bold text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 py-2 flex items-center justify-center gap-1 rounded-lg transition"
        >
          + Add a task
        </button>
      </div>
    </div>
  );
}

export default KanbanColumn;
