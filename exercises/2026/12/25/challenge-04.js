// See README.md for challenge requirements.

export function countTasksByStatus(tasks, status) {
  return tasks.filter((task) => task.status === status).length;
}
