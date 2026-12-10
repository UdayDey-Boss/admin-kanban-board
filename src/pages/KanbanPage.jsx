import { useState } from "react";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import { DndContext, closestCorners } from "@dnd-kit/core";
import KanbanColumn from "../components/kanban/KanbanColumn";
import TaskModal from "../components/kanban/TaskModal";
import {
  getTasks,
  createTaskAPI,
  deleteTaskAPI,
  updateTaskStatusAPI,
} from "../api/mockApi";

function KanbanPage() {
  const queryClient = useQueryClient();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const [simulateError, setSimulateError] = useState(false);

  const tasksQuery = useQuery({
    queryKey: ["tasks"],
    queryFn: getTasks,
  });

  const createMutation = useMutation({
    mutationFn: createTaskAPI,
    onSuccess: function () {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteTaskAPI,
    onSuccess: function () {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
  });

  const updateMutation = useMutation({
    mutationFn: function (taskData) {
      return updateTaskStatusAPI(taskData, simulateError);
    },
  });

  function openCreateModal() {
    setEditingTask(null);
    setIsModalOpen(true);
  }

  function handleEdit(task) {
    setEditingTask(task);
    setIsModalOpen(true);
  }

  function handleSaveTask(taskData) {
    createMutation.mutate(taskData);
    setIsModalOpen(false);
  }

  function handleDelete(taskId) {
    let confirm = window.confirm("Are you sure you want to delete this task?");
    if (confirm === true) {
      deleteMutation.mutate(taskId);
    }
  }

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

    let oldTasks = allTasks;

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

    updateMutation.mutate(
      {
        id: activeId,
        title: draggedTask.title,
        status: newStatus,
      },
      {
        onError: function () {
          queryClient.setQueryData(["tasks"], oldTasks);
          alert("API Failed! Card moved back to its original position.");
        },
      },
    );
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
          <KanbanColumn
            id="todo"
            title="To Do"
            tasks={todoTasks}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
          <KanbanColumn
            id="inprogress"
            title="In Progress"
            tasks={inProgressTasks}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
          <KanbanColumn
            id="review"
            title="Review"
            tasks={reviewTasks}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
          <KanbanColumn
            id="done"
            title="Done"
            tasks={doneTasks}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </div>
      </DndContext>
    );
  }

  let modalContent = null;
  if (isModalOpen === true) {
    modalContent = (
      <TaskModal
        editingTask={editingTask}
        onClose={function () {
          setIsModalOpen(false);
        }}
        onSave={handleSaveTask}
      />
    );
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-bold text-gray-800">Kanban Board</h1>

          {/* Simulate API Error Checkbox */}
          <label className="flex items-center gap-2 cursor-pointer bg-red-50 text-red-600 px-3 py-1 rounded border border-red-200 text-sm font-semibold">
            <input
              type="checkbox"
              checked={simulateError}
              onChange={function (e) {
                setSimulateError(e.target.checked);
              }}
            />
            Simulate API Error
          </label>
        </div>

        <button
          onClick={openCreateModal}
          className="bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700 transition"
        >
          + Add New Task
        </button>
      </div>
      {content}
      {modalContent}
    </div>
  );
}

export default KanbanPage;
