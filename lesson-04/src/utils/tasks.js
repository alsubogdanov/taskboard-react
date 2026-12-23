export const getActive = (list) => list.filter((task) => !task.done);

export const getDone = (list) => list.filter((task) => task.done);

export const toggleDone = (list, id) =>
  list.map((task) => (task.id === id ? { ...task, done: !task.done } : task));

export const removeTask = (list, id) => list.filter((task) => task.id !== id);

export const toggleImportant = (list, id) =>
  list.map((task) => (task.id === id ? { ...task, important: !task.important } : task));

export function addTask(list, data) {
  const ids = list.map((task) => task.id);
  const task = {
    ...data,
    id: Math.max(0, ...ids) + 1,
    title: data.title.trim(),
    done: false,
  };
  return [...list, task];
}

export function getVisible(list, filter) {
  if (filter === "active") {
    return getActive(list);
  }
  if (filter === "done") {
    return getDone(list);
  }
  return list;
}

export function searchTasks(list, query) {
  const text = query.trim().toLowerCase();
  if (text === "") {
    return list;
  }
  return list.filter((task) => task.title.toLowerCase().includes(text));
}

export const sortByTime = (list) => list.toSorted((a, b) => a.time.localeCompare(b.time));

export function formatCount(n) {
  const last = n % 10;
  const lastTwo = n % 100;

  if (last === 1 && lastTwo !== 11) {
    return `${n} задача`;
  }
  if (last >= 2 && last <= 4 && (lastTwo < 12 || lastTwo > 14)) {
    return `${n} задачи`;
  }
  return `${n} задач`;
}
