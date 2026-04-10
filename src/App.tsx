import { useState, useEffect } from "react";
import "./App.css";
import Header from "./components/Header/Component";
import Board from "./components/Board/Component";
import Footer from "./components/Footer/Component";
import { ColumnType } from "./types/types";
import { Routes, Route } from "react-router-dom";
import TaskPage from "./components/TaskPage/Component";

const initialData: ColumnType[] = [
  {
    id: "backlog",
    title: "Backlog",
    tasks: [{ id: "1", name: "Login page", description: "Create login UI" }],
  },
  {
    id: "ready",
    title: "Ready",
    tasks: [],
  },
  {
    id: "inprogress",
    title: "In Progress",
    tasks: [],
  },
  {
    id: "finished",
    title: "Finished",
    tasks: [],
  },
];

function App() {
  const [columns, setColumns] = useState<ColumnType[]>(() => {
    const saved = localStorage.getItem("kanbanData");
    try {
      return saved ? JSON.parse(saved) : initialData;
    } catch {
      return initialData;
    }
  });
  useEffect(() => {
    localStorage.setItem("kanbanData", JSON.stringify(columns));
  }, [columns]);
  const addTask = (title: string) => {
    if (!title.trim()) return;

    setColumns((prev) =>
      prev.map((col) =>
        col.id === "backlog"
          ? {
              ...col,
              tasks: [
                ...col.tasks,
                {
                  id: Date.now().toString(),
                  name: title,
                  description: "",
                },
              ],
            }
          : col,
      ),
    );
  };

  const updateTask = (taskId: string, description: string) => {
    setColumns((prev) =>
      prev.map((col) => ({
        ...col,
        tasks: col.tasks.map((task) =>
          task.id === taskId ? { ...task, description } : task,
        ),
      })),
    );
  };

  const moveTask = (sourceId: string, targetId: string, taskId: string) => {
    setColumns((prev) => {
      const sourceCol = prev.find((col) => col.id === sourceId);
      const task = sourceCol?.tasks.find((t) => t.id === taskId);

      if (!task) return prev;

      return prev.map((col) => {
        if (col.id === sourceId) {
          return {
            ...col,
            tasks: col.tasks.filter((t) => t.id !== taskId),
          };
        }

        if (col.id === targetId) {
          return {
            ...col,
            tasks: [...col.tasks, task],
          };
        }

        return col;
      });
    });
  };

  const backlogCount =
    columns.find((col) => col.id === "backlog")?.tasks.length || 0;

  const finishedCount =
    columns.find((col) => col.id === "finished")?.tasks.length || 0;

  return (
    <div className="app">
      <Header />
      <main>
        <Routes>
          <Route
            path="/"
            element={
              <Board columns={columns} addTask={addTask} moveTask={moveTask} />
            }
          />
          <Route
            path="/tasks/:id"
            element={<TaskPage columns={columns} updateTask={updateTask} />}
          />
        </Routes>
      </main>

      <Footer backlogCount={backlogCount} finishedCount={finishedCount} />
    </div>
  );
}

export default App;
