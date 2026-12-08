import { useQuery, useQueryClient } from "@tanstack/react-query";
import { DndContext, closestCorners } from "@dnd-kit/core";
import KanbanColumn from "../components/kanban/KanbanColumn";
import { getTasks } from "../api/mockApi";

function KanbanPage() {
  const queryClient = useQueryClient();

  const tasksQuery = useQuery({
    queryKey: ["tasks"],
    queryFn: getTasks,
  });

  function handleDragEnd(event) {
    const activeId = event.active.id;
    const overId = event.over.id;

    if (overId === null) {
      return;
    }

    let allTasks = tasksQuery.data;

    let draggedTask = null;
    for (let i = 0; i < allTasks.length; i++) {
      if (allTasks[i].id === activeId) {
        draggedTask = allTasks[i];
      }
    }

    if (draggedTask === null) {
      return;
    }

    let newStatus = draggedTask.status;

    if (
      overId === "todo" ||
      overId === "inprogress" ||
      overId === "review" ||
      overId === "done"
    ) {
      newStatus = overId;
    } else {
      for (let i = 0; i < allTasks.length; i++) {
        if (allTasks[i].id === overId) {
          newStatus = allTasks[i].status;
        }
      }
    }

    let updatedTasks = [];
    for (let i = 0; i < allTasks.length; i++) {
      if (allTasks[i].id === activeId) {
        let changedTask = {
          id: allTasks[i].id,
          title: allTasks[i].title,
          status: newStatus,
          priority: allTasks[i].priority,
        };
        updatedTasks.push(changedTask);
      } else {
        updatedTasks.push(allTasks[i]);
      }
    }

    queryClient.setQueryData(["tasks"], updatedTasks);
  }

  let content = null;

  if (tasksQuery.isLoading === true) {
    content = <p className="text-gray-500">Loading board...</p>;
  }

  if (tasksQuery.isSuccess === true) {
    let tasks = tasksQuery.data;

    let todoTasks = [];
    let inProgressTasks = [];
    let reviewTasks = [];
    let doneTasks = [];

    for (let i = 0; i < tasks.length; i++) {
      if (tasks[i].status === "todo") {
        todoTasks.push(tasks[i]);
      }
      if (tasks[i].status === "inprogress") {
        inProgressTasks.push(tasks[i]);
      }
      if (tasks[i].status === "review") {
        reviewTasks.push(tasks[i]);
      }
      if (tasks[i].status === "done") {
        doneTasks.push(tasks[i]);
      }
    }

    content = (
      <DndContext onDragEnd={handleDragEnd} collisionDetection={closestCorners}>
        <div className="flex gap-4 overflow-x-auto pb-4">
          <KanbanColumn id="todo" title="To Do" tasks={todoTasks} />
          <KanbanColumn
            id="inprogress"
            title="In Progress"
            tasks={inProgressTasks}
          />
          <KanbanColumn id="review" title="Review" tasks={reviewTasks} />
          <KanbanColumn id="done" title="Done" tasks={doneTasks} />
        </div>
      </DndContext>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Kanban Board</h1>
      {content}
    </div>
  );
}

export default KanbanPage;
