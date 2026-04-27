import { createTaskStore } from "./tasks.js";
import { createStorage } from "./storage.js";
import { createUI } from "./ui.js";

const storage = createStorage();
const taskStore = createTaskStore();

createUI({
  storage,
  taskStore,
});
