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

export function updateTaskAPI(taskId, newStatus) {
  return fetch("https://dummyjson.com/todos/" + taskId, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ completed: newStatus === "done" }),
  })
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      return data;
    });
}
