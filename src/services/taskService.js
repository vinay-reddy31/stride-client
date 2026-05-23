import api from "@/lib/api";

export async function listTasks(params = {}) {
  const { data } = await api.get("/tasks", { params });
  return data.tasks;
}

export async function getStats() {
  const { data } = await api.get("/tasks/stats");
  return data.stats;
}

export async function createTask(payload) {
  const { data } = await api.post("/tasks", payload);
  return data.task;
}

export async function updateTask(id, payload) {
  const { data } = await api.patch(`/tasks/${id}`, payload);
  return data.task;
}

export async function deleteTask(id) {
  await api.delete(`/tasks/${id}`);
}

export async function reorderTasks(items) {
  await api.post("/tasks/reorder", { items });
}

export async function listComments(taskId) {
  const { data } = await api.get(`/tasks/${taskId}/comments`);
  return data.comments;
}

export async function createComment(taskId, body) {
  const { data } = await api.post(`/tasks/${taskId}/comments`, { body });
  return data.comment;
}

export async function deleteComment(commentId) {
  await api.delete(`/tasks/comments/${commentId}`);
}
