import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import TaskCard from "./TaskCard";

function KanbanColumn(props) {
  const { setNodeRef } = useDroppable({ id: props.id });

  let taskIds = [];
  for (let i = 0; i < props.tasks.length; i++) {
    taskIds.push(props.tasks[i].id);
  }

  return (
    <div
      ref={setNodeRef}
      className="bg-gray-100 rounded-lg p-4 flex flex-col min-h-[500px] w-80 shrink-0"
    >
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-bold text-gray-700">{props.title}</h3>
        <span className="bg-gray-300 text-gray-700 text-xs px-2 py-1 rounded-full">
          {props.tasks.length}
        </span>
      </div>

      <div className="flex-1">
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
      </div>
    </div>
  );
}

export default KanbanColumn;
