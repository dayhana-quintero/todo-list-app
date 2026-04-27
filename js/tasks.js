export function createTaskStore() {
  const tasks = [];

  return {
    getAll() {
      return [...tasks];
    },
    setAll(nextTasks = []) {
      tasks.length = 0;
      tasks.push(...nextTasks);
      return this.getAll();
    },
    addTask(title) {
      const trimmedTitle = title.trim();

      if (!trimmedTitle) {
        throw new Error("Task title is required.");
      }

      const task = {
        id: createTaskId(),
        title: trimmedTitle,
        completed: false,
      };

      tasks.push(task);
      return task;
    },
    toggleTask(taskId) {
      const task = tasks.find((item) => item.id === taskId);

      if (!task) {
        return null;
      }

      task.completed = !task.completed;
      return { ...task };
    },
    removeTask(taskId) {
      const taskIndex = tasks.findIndex((item) => item.id === taskId);

      if (taskIndex === -1) {
        return null;
      }

      const [removedTask] = tasks.splice(taskIndex, 1);
      return { ...removedTask };
    },
    updateTask(taskId, nextTitle) {
      const task = tasks.find((item) => item.id === taskId);
      const trimmedTitle = nextTitle.trim();

      if (!task || !trimmedTitle) {
        return null;
      }

      task.title = trimmedTitle;
      return { ...task };
    },
  };
}

function createTaskId() {
  if (globalThis.crypto && typeof globalThis.crypto.randomUUID === "function") {
    return globalThis.crypto.randomUUID();
  }

  return `task-${Date.now()}-${Math.floor(Math.random() * 100000)}`;
}
