export function createUI({ storage, taskStore }) {
  const form = document.querySelector("#task-form");
  const input = document.querySelector("#task-input");
  const list = document.querySelector("#task-list");
  const emptyState = document.querySelector("#empty-state");
  const counter = document.querySelector("#task-counter");
  const template = document.querySelector("#task-item-template");
  const deleteTaskModalElement = document.querySelector("#delete-task-modal");
  const deleteTaskName = document.querySelector("#delete-task-modal-name");
  const confirmDeleteTaskButton = document.querySelector("#confirm-delete-task-button");
  const deleteTaskModal = new bootstrap.Modal(deleteTaskModalElement);
  let pendingDeleteTaskId = null;
  let editingTaskId = null;

  const savedTasks = storage.load();
  taskStore.setAll(savedTasks);
  renderTasks(taskStore.getAll());

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const taskTitle = input.value.trim();

    if (!taskTitle) {
      input.classList.add("is-invalid");
      input.focus();
      return;
    }

    input.classList.remove("is-invalid");

    taskStore.addTask(taskTitle);
    const tasks = taskStore.getAll();

    storage.save(tasks);
    renderTasks(tasks);

    form.reset();
    input.focus();
  });

  input.addEventListener("input", () => {
    if (input.value.trim()) {
      input.classList.remove("is-invalid");
    }
  });

  function renderTasks(tasks) {
    list.innerHTML = "";

    tasks.forEach((task) => {
      const taskItem = template.content.firstElementChild.cloneNode(true);
      const checkbox = taskItem.querySelector(".form-check-input");
      const text = taskItem.querySelector(".task-text");
      const status = taskItem.querySelector("small");
      const editButton = taskItem.querySelectorAll("button")[0];
      const deleteButton = taskItem.querySelector(".app-delete-trigger");
      const isEditing = editingTaskId === task.id;

      taskItem.dataset.taskId = task.id;
      taskItem.classList.toggle("task-completed", task.completed);
      taskItem.classList.toggle("task-editing", isEditing);
      checkbox.checked = task.completed;
      text.textContent = task.title;
      status.textContent = task.completed ? "Tarea completada" : "Tarea pendiente";
      checkbox.disabled = isEditing;
      deleteButton.disabled = isEditing;

      if (isEditing) {
        renderEditableTask(taskItem, task, {
          checkbox,
          text,
          status,
          editButton,
          deleteButton,
        });
      } else {
        editButton.textContent = "Editar";
        editButton.classList.remove("app-btn-save");
        checkbox.addEventListener("change", () => {
          taskStore.toggleTask(task.id);
          const updatedTasks = taskStore.getAll();

          storage.save(updatedTasks);
          renderTasks(updatedTasks);
        });

        editButton.addEventListener("click", () => {
          if (editingTaskId === task.id) {
            return;
          }

          editingTaskId = task.id;
          renderTasks(taskStore.getAll());
        });

        deleteButton.addEventListener("click", () => {
          pendingDeleteTaskId = task.id;
          deleteTaskName.textContent = `"${task.title}"`;
          deleteTaskModal.show();
        });
      }

      list.appendChild(taskItem);
    });

    const hasTasks = tasks.length > 0;
    list.classList.toggle("d-none", !hasTasks);
    emptyState.classList.toggle("d-none", hasTasks);
    counter.textContent = `${tasks.length} ${tasks.length === 1 ? "tarea" : "tareas"}`;
  }

  confirmDeleteTaskButton.addEventListener("click", () => {
    if (!pendingDeleteTaskId) {
      return;
    }

    taskStore.removeTask(pendingDeleteTaskId);
    pendingDeleteTaskId = null;

    const updatedTasks = taskStore.getAll();
    storage.save(updatedTasks);
    renderTasks(updatedTasks);
    deleteTaskModal.hide();
  });

  deleteTaskModalElement.addEventListener("hidden.bs.modal", () => {
    pendingDeleteTaskId = null;
    deleteTaskName.textContent = "";
  });

  return {
    storage,
    taskStore,
  };

  function renderEditableTask(taskItem, task, controls) {
    const { text, status, editButton, deleteButton } = controls;
    const textContainer = text.parentElement;
    const editField = document.createElement("input");
    const actionGroup = deleteButton.parentElement;
    const cancelButton = document.createElement("button");

    editField.type = "text";
    editField.value = task.title;
    editField.className = "form-control app-edit-input";
    editField.setAttribute("aria-label", "Editar tarea");

    text.replaceWith(editField);
    status.textContent = "Editando tarea";
    editButton.textContent = "Guardar";
    editButton.classList.add("app-btn-save");
    deleteButton.textContent = "Cancelar";

    requestAnimationFrame(() => {
      editField.focus();
      editField.select();
    });

    editButton.addEventListener("click", handleSave);
    deleteButton.addEventListener("click", handleCancel);
    editField.addEventListener("keydown", handleKeydown);

    function handleSave(event) {
      event.preventDefault();

      const updatedTask = taskStore.updateTask(task.id, editField.value);

      if (!updatedTask) {
        editField.classList.add("is-invalid");
        editField.focus();
        return;
      }

      editingTaskId = null;
      persistAndRender();
    }

    function handleCancel(event) {
      event.preventDefault();
      editingTaskId = null;
      renderTasks(taskStore.getAll());
    }

    function handleKeydown(event) {
      if (event.key === "Enter") {
        handleSave(event);
      }

      if (event.key === "Escape") {
        handleCancel(event);
      }
    }

    function persistAndRender() {
      const updatedTasks = taskStore.getAll();
      storage.save(updatedTasks);
      renderTasks(updatedTasks);
    }
  }
}
