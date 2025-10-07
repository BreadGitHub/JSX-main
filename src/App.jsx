import { useState, useEffect } from "react";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [group, setGroup] = useState("");
  const [selectedTaskId, setSelectedTaskId] = useState(null);
  const [filterGroup, setFilterGroup] = useState("Все");

  // Для редактирования
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editDate, setEditDate] = useState("");
  const [editGroup, setEditGroup] = useState("");

  useEffect(() => {
    const task = tasks.find(t => t.id === selectedTaskId);
    if (task) {
      setEditTitle(task.title);
      setEditDescription(task.description);
      setEditDate(task.date);
      setEditGroup(task.group || "");
    } else {
      setEditTitle("");
      setEditDescription("");
      setEditDate("");
      setEditGroup("");
    }
  }, [selectedTaskId, tasks]);

  const addTask = () => {
    if (!title.trim()) return;
    const newTask = {
      id: Date.now(),
      title: title.trim(),
      description: description.trim(),
      date: date.trim(),
      group: group.trim(),
      completed: false,
      favorite: false,
    };
    setTasks([...tasks, newTask]);
    setTitle("");
    setDescription("");
    setDate("");
    setGroup("");
    setSelectedTaskId(newTask.id);
  };

  const toggleCompleted = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const toggleFavorite = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, favorite: !task.favorite } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
    if (selectedTaskId === id) setSelectedTaskId(null);
  };

  const saveEdits = () => {
    if (!editTitle.trim()) return alert("Название не может быть пустым");
    setTasks(tasks.map(task =>
      task.id === selectedTaskId
        ? {
            ...task,
            title: editTitle.trim(),
            description: editDescription.trim(),
            date: editDate.trim(),
            group: editGroup.trim(),
            // favorite не меняется здесь
          }
        : task
    ));
  };

  const groups = Array.from(new Set(tasks.map(t => t.group).filter(g => g))).sort();

  const filteredTasks = tasks.filter(task =>
    filterGroup === "Все" ? true : task.group === filterGroup
  );

  filteredTasks.sort((a, b) => {
    if (a.favorite !== b.favorite) return b.favorite - a.favorite;
    if (!a.date && !b.date) return 0;
    if (!a.date) return 1;
    if (!b.date) return -1;
    return new Date(a.date) - new Date(b.date);
  });

  const selectedTask = tasks.find(task => task.id === selectedTaskId);

  return (
    <div style={{
      maxWidth: 900,
      margin: "20px auto",
      fontFamily: "Arial, sans-serif",
      display: "flex",
      gap: 20,
    }}>
      {/* Левая колонка — редактируемые детали выбранной задачи */}
      <div style={{ flex: 1, borderRight: "1px solid #ccc", paddingRight: 10 }}>
        <h2>Детали задачи</h2>
        {selectedTask ? (
          <div>
            <button
              onClick={() => toggleFavorite(selectedTask.id)}
              style={{
                padding: "6px 12px",
                marginBottom: 10,
                cursor: "pointer",
                fontSize: 16,
                backgroundColor: selectedTask.favorite ? "#f5b301" : "#eee",
                border: "none",
                borderRadius: 4,
                color: selectedTask.favorite ? "#fff" : "#333",
              }}
              title={selectedTask.favorite ? "Убрать из избранных" : "Добавить в избранные"}
            >
              {selectedTask.favorite ? "★ Избранная" : "☆ Сделать избранной"}
            </button>
            <input
              type="text"
              value={editTitle}
              onChange={e => setEditTitle(e.target.value)}
              placeholder="Название"
              style={{ width: "100%", padding: 8, fontSize: 18, marginBottom: 10, boxSizing: "border-box" }}
            />
            <textarea
              value={editDescription}
              onChange={e => setEditDescription(e.target.value)}
              placeholder="Описание"
              rows={5}
              style={{ width: "100%", padding: 8, marginBottom: 10, boxSizing: "border-box" }}
            />
            <input
              type="date"
              value={editDate}
              onChange={e => setEditDate(e.target.value)}
              style={{ width: "100%", padding: 8, marginBottom: 10, boxSizing: "border-box" }}
            />
            <input
              type="text"
              value={editGroup}
              onChange={e => setEditGroup(e.target.value)}
              placeholder="Группа"
              style={{ width: "100%", padding: 8, marginBottom: 10, boxSizing: "border-box" }}
            />
            <button
              onClick={saveEdits}
              style={{
                padding: "8px 16px",
                marginRight: 10,
                cursor: "pointer",
                fontSize: 16,
              }}
            >
              Сохранить
            </button>
            <button
              onClick={() => deleteTask(selectedTask.id)}
              style={{
                backgroundColor: "red",
                color: "white",
                border: "none",
                padding: "8px 16px",
                cursor: "pointer",
                borderRadius: 4,
                fontSize: 16,
              }}
            >
              Удалить задачу
            </button>
          </div>
        ) : (
          <p>Выберите задачу справа, чтобы увидеть и отредактировать детали.</p>
        )}
      </div>

      {/* Правая колонка — фильтр, список задач и форма добавления */}
      <div style={{ flex: 1, paddingLeft: 10 }}>
        <h2>Задачи</h2>

        {/* Фильтр по группе */}
        <div style={{ marginBottom: 10 }}>
          <label>
            Группа:{" "}
            <select
              value={filterGroup}
              onChange={e => setFilterGroup(e.target.value)}
              style={{ padding: 6, fontSize: 16 }}
            >
              <option value="Все">Все</option>
              {groups.map(g => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
          </label>
        </div>

        <ul style={{ listStyle: "none", paddingLeft: 0, maxHeight: 370, overflowY: "auto" }}>
          {filteredTasks.map(task => (
            <li
              key={task.id}
              onClick={() => setSelectedTaskId(task.id)}
              style={{
                padding: "8px 12px",
                marginBottom: 4,
                cursor: "pointer",
                backgroundColor: task.id === selectedTaskId ? "#d0eaff" : "#f9f9f9",
                borderRadius: 4,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                fontWeight: task.completed ? "normal" : "bold",
                textDecoration: task.completed ? "line-through" : "none",
                color: task.completed ? "#888" : "#000",
              }}
              title={task.group ? `Группа: ${task.group}` : undefined}
            >
              <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                {task.title} {task.date ? `(${task.date})` : ""}
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={e => {
                    e.stopPropagation();
                    toggleCompleted(task.id);
                  }}
                  title="Отметить выполненной"
                />
                <span
                  onClick={e => {
                    e.stopPropagation();
                    toggleFavorite(task.id);
                  }}
                  title={task.favorite ? "Убрать из избранных" : "Добавить в избранные"}
                  style={{
                    cursor: "pointer",
                    color: task.favorite ? "#f5b301" : "#ccc",
                    fontSize: 20,
                    userSelect: "none",
                  }}
                >
                  ★
                </span>
              </span>
            </li>
          ))}
        </ul>

        {/* Форма добавления новой задачи */}
        <div style={{ marginTop: 20 }}>
          <h3>Добавить задачу</h3>
          <input
            type="text"
            placeholder="Название"
            value={title}
            onChange={e => setTitle(e.target.value)}
            style={{ width: "100%", padding: 8, marginBottom: 8, boxSizing: "border-box" }}
          />
          <textarea
            placeholder="Описание"
            value={description}
            onChange={e => setDescription(e.target.value)}
            rows={3}
            style={{ width: "100%", padding: 8, marginBottom: 8, boxSizing: "border-box" }}
          />
          <input
            type="date"
            value={date}
            onChange={e => setDate(e.target.value)}
            style={{ width: "100%", padding: 8, marginBottom: 8, boxSizing: "border-box" }}
          />
          <input
            type="text"
            placeholder="Группа"
            value={group}
            onChange={e => setGroup(e.target.value)}
            style={{ width: "100%", padding: 8, marginBottom: 8, boxSizing: "border-box" }}
          />
          <button
            onClick={addTask}
            style={{ padding: "8px 16px", fontSize: 16, width: "100%" }}
            disabled={!title.trim()}
          >
            Добавить
          </button>
        </div>
      </div>
    </div>
  );
}