export function getTasks() {
  return fetch("https://dummyjson.com/todos?limit=6")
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
        });
      }
      return tasks;
    });
}

export function createTaskAPI(newTask) {
  return fetch("https://dummyjson.com/todos/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      todo: newTask.title,
      completed: false,
      userId: 1,
    }),
  }).then(function (response) {
    return response.json();
  });
}

export function deleteTaskAPI(taskId) {
  return fetch("https://dummyjson.com/todos/" + taskId, {
    method: "DELETE",
  }).then(function (response) {
    return response.json();
  });
}

export function updateTaskStatusAPI(taskData, simulateError) {
  return new Promise(function (resolve, reject) {
    setTimeout(function () {
      if (simulateError === true) {
        reject(new Error("Simulated API Error: Failed to update task."));
      } else {
        resolve(taskData);
      }
    }, 1000);
  });
}
