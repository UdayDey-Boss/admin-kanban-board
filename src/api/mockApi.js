const STORAGE_KEY = "kanban_tasks_db";

function getLocalTasks() {
  const data = localStorage.getItem(STORAGE_KEY);
  if (data !== null) {
    return JSON.parse(data);
  }
  return null;
}

function saveLocalTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

export function getTasks() {
  return new Promise(function (resolve) {
    setTimeout(function () {
      let localTasks = getLocalTasks();
      if (localTasks !== null) {
        resolve(localTasks);
      } else {
        fetch("https://dummyjson.com/todos?limit=6")
          .then(function (response) {
            return response.json();
          })
          .then(function (data) {
            let tasks = [];
            for (let i = 0; i < data.todos.length; i++) {
              let taskStatus = "todo";
              if (data.todos[i].completed === true) {
                taskStatus = "done";
              }
              tasks.push({
                id: String(data.todos[i].id),
                title: data.todos[i].todo,
                status: taskStatus,
                priority: "medium",
                date: "2026-12-15",
              });
            }
            saveLocalTasks(tasks);
            resolve(tasks);
          });
      }
    }, 500);
  });
}

export function createTaskAPI(newTask) {
  return new Promise(function (resolve) {
    setTimeout(function () {
      let tasks = getLocalTasks();
      if (tasks === null) {
        tasks = [];
      }

      let task = {
        id: String(Date.now()),
        title: newTask.title,
        status: newTask.status,
        priority: newTask.priority,
        date: newTask.date,
      };
      tasks.push(task);
      saveLocalTasks(tasks);
      resolve(task);
    }, 500);
  });
}

export function deleteTaskAPI(taskId) {
  return new Promise(function (resolve) {
    setTimeout(function () {
      let tasks = getLocalTasks();
      if (tasks !== null) {
        let newTasks = [];
        for (let i = 0; i < tasks.length; i++) {
          if (tasks[i].id !== taskId) {
            newTasks.push(tasks[i]);
          }
        }
        saveLocalTasks(newTasks);
      }
      resolve({ success: true });
    }, 500);
  });
}


export function updateTaskAPI(updatedTask) {
  return new Promise(function (resolve) {
    setTimeout(function () {
      let tasks = getLocalTasks();
      if (tasks !== null) {
        for (let i = 0; i < tasks.length; i++) {
          if (tasks[i].id === updatedTask.id) {
            tasks[i].title = updatedTask.title;
            tasks[i].status = updatedTask.status;
            tasks[i].priority = updatedTask.priority;
            tasks[i].date = updatedTask.date; // Date update hobe
          }
        }
        saveLocalTasks(tasks);
      }
      resolve({ success: true });
    }, 500);
  });
}


export function updateTaskStatusAPI(taskData, simulateError) {
  return new Promise(function (resolve, reject) {
    setTimeout(function () {
      if (simulateError === true) {
        reject(new Error("Simulated API Error"));
      } else {
        let tasks = getLocalTasks();
        if (tasks !== null) {
          for (let i = 0; i < tasks.length; i++) {
            if (tasks[i].id === taskData.id) {
              tasks[i].status = taskData.status;
            }
          }
          saveLocalTasks(tasks);
        }
        resolve(taskData);
      }
    }, 1000);
  });
}
