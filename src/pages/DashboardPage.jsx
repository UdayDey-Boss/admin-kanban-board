import { useState, useEffect } from "react";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import { DndContext, closestCorners } from "@dnd-kit/core";
import KanbanColumn from "../components/kanban/KanbanColumn";
import TaskModal from "../components/kanban/TaskModal";
import MetricCard from "../components/kanban/MetricCard";
import {
  getTasks,
  createTaskAPI,
  deleteTaskAPI,
  updateTaskStatusAPI,
  updateTaskAPI,
} from "../api/mockApi";

function DashboardPage() {
  const queryClient = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [simulateError, setSimulateError] = useState(false);
  const [showToast, setShowToast] = useState(false);

  useEffect(
    function () {
      if (showToast === true) {
        setTimeout(function () {
          setShowToast(false);
        }, 3000);
      }
    },
    [showToast],
  );

  const tasksQuery = useQuery({ queryKey: ["tasks"], queryFn: getTasks });

  const createMutation = useMutation({
    mutationFn: createTaskAPI,
    onSuccess: function (data, variables) {
      let oldTasks = queryClient.getQueryData(["tasks"]);
      let newTasks = [];
      for (let i = 0; i < oldTasks.length; i++) {
        newTasks.push(oldTasks[i]);
      }
      newTasks.push({
        id: String(Date.now()),
        title: variables.title,
        status: variables.status,
        priority: variables.priority,
        date: variables.date, // Date add koro
      });
      queryClient.setQueryData(["tasks"], newTasks);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteTaskAPI,
    onSuccess: function (data, taskId) {
      let oldTasks = queryClient.getQueryData(["tasks"]);
      let newTasks = [];
      for (let i = 0; i < oldTasks.length; i++) {
        if (oldTasks[i].id !== taskId) {
          newTasks.push(oldTasks[i]);
        }
      }
      queryClient.setQueryData(["tasks"], newTasks);
    },
  });

  const editMutation = useMutation({
    mutationFn: updateTaskAPI,
    onSuccess: function (data, variables) {
      let oldTasks = queryClient.getQueryData(["tasks"]);
      let newTasks = [];
      for (let i = 0; i < oldTasks.length; i++) {
        if (oldTasks[i].id === variables.id) {
          newTasks.push({
            id: variables.id,
            title: variables.title,
            status: variables.status,
            priority: variables.priority,
            date: variables.date,
          });
        } else {
          newTasks.push(oldTasks[i]);
        }
      }
      queryClient.setQueryData(["tasks"], newTasks);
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
    if (taskData.id === null) {
      createMutation.mutate(taskData);
    } else {
      editMutation.mutate(taskData);
    }
    setIsModalOpen(false);
  }
  function handleDelete(taskId) {
    let confirm = window.confirm("Are you sure?");
    if (confirm === true) {
      deleteMutation.mutate(taskId);
    }
  }

  function handleDragEnd(event) {
    if (event.over === null) {
      return;
    }
    const activeId = event.active.id;
    const overId = event.over.id;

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
    let withoutDragged = [];
    for (let i = 0; i < allTasks.length; i++) {
      if (allTasks[i].id !== activeId) {
        withoutDragged.push(allTasks[i]);
      }
    }

    let insertIndex = withoutDragged.length;
    for (let i = 0; i < withoutDragged.length; i++) {
      if (withoutDragged[i].id === overId) {
        insertIndex = i;
      }
    }

    withoutDragged.splice(insertIndex, 0, {
      id: draggedTask.id,
      title: draggedTask.title,
      status: newStatus,
      priority: draggedTask.priority,
      date: draggedTask.date,
    });

    queryClient.setQueryData(["tasks"], withoutDragged);
    updateMutation.mutate(
      { id: activeId, title: draggedTask.title, status: newStatus },
      {
        onError: function () {
          queryClient.setQueryData(["tasks"], oldTasks);
          setShowToast(true);
        },
      },
    );
  }

  let content = null;

  if (tasksQuery.isLoading === true) {
    content = (
      <div className="flex justify-center items-center h-64">
        <p className="text-gray-500 font-medium text-lg">Loading tasks...</p>
      </div>
    );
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
      <div className="flex flex-col gap-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-2">
          <MetricCard title="Total Tasks" count={tasks.length} />
          <MetricCard title="In Progress" count={inProgressTasks.length} />
          <MetricCard title="Completed" count={doneTasks.length} />
        </div>

        <DndContext
          onDragEnd={handleDragEnd}
          collisionDetection={closestCorners}
        >
          <div className="flex gap-6 overflow-x-auto pb-6 w-full">
            <KanbanColumn
              id="todo"
              title="Todo"
              tasks={todoTasks}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onAdd={openCreateModal}
            />
            <KanbanColumn
              id="inprogress"
              title="In Progress"
              tasks={inProgressTasks}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onAdd={openCreateModal}
            />
            <KanbanColumn
              id="review"
              title="Review"
              tasks={reviewTasks}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onAdd={openCreateModal}
            />
            <KanbanColumn
              id="done"
              title="Done"
              tasks={doneTasks}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onAdd={openCreateModal}
            />
          </div>
        </DndContext>
      </div>
    );
  }

  let toastBox = null;
  if (showToast === true) {
    toastBox = (
      <div className="fixed top-24 left-1/2 transform -translate-x-1/2 bg-red-50 border border-red-200 text-red-600 px-6 py-4 rounded-xl shadow-lg flex items-center gap-3 z-50">
        <span className="bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center font-bold">
          !
        </span>
        <div>
          <p className="font-bold">Failed to move task!</p>
          <p className="text-xs">Changes have been rolled back.</p>
        </div>
      </div>
    );
  }

  let modalBox = null;
  if (isModalOpen === true) {
    modalBox = (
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
    <div className="flex flex-col h-full relative">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Dashboard Overview</h1>
        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2 cursor-pointer text-sm font-medium text-gray-600">
            <input
              type="checkbox"
              checked={simulateError}
              onChange={function (e) {
                setSimulateError(e.target.checked);
              }}
              className="accent-indigo-600"
            />
            Simulate Error
          </label>
          <button
            onClick={openCreateModal}
            className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl shadow-sm hover:bg-indigo-700 transition flex items-center gap-2 font-medium"
          >
            + Add Task
          </button>
        </div>
      </div>
      {content}
      {toastBox}
      {modalBox}
    </div>
  );
}

export default DashboardPage;
