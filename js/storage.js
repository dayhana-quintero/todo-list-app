export function createStorage() {
  const storageKey = "todo-list-app.tasks";

  return {
    load() {
      try {
        const rawTasks = localStorage.getItem(storageKey);

        if (!rawTasks) {
          return [];
        }

        const parsedTasks = JSON.parse(rawTasks);
        return Array.isArray(parsedTasks) ? parsedTasks : [];
      } catch {
        return [];
      }
    },
    save(tasks) {
      try {
        localStorage.setItem(storageKey, JSON.stringify(tasks));
      } catch {
        return;
      }
    },
  };
}
