import { ColumnType, Task } from "../../types/types";
import { useState } from "react";
import { Link } from "react-router-dom";
import styles from "./Component.module.css";

const prevColumnMap: Record<string, string> = {
  ready: "backlog",
  inprogress: "ready",
  finished: "inprogress",
};

type ColumnProps = {
  column: ColumnType;
  addTask: (title: string) => void;
  moveTask: (sourceId: string, targetId: string, taskId: string) => void;
  allColumns: ColumnType[];
};

function Column({ column, addTask, moveTask, allColumns }: ColumnProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const sourceColumn = allColumns.find(
    (col: any) => col.id === prevColumnMap[column.id],
  );

  return (
    <div className={styles.column}>
      <h3 className={styles.title}>{column.title}</h3>

      {column.tasks.map((task: Task) => (
        <Link
          key={task.id}
          to={`/tasks/${task.id}`}
          className={styles.taskLink}
        >
          <div className={styles.task}>{task.name}</div>
        </Link>
      ))}

      {column.id === "backlog" && (
        <>
          {isAdding ? (
            <>
              <input
                className={styles.input}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
              />
              <button
                className={styles.addButton}
                onClick={() => {
                  addTask(inputValue);
                  setInputValue("");
                  setIsAdding(false);
                }}
              >
                Submit
              </button>
            </>
          ) : (
            <button
              className={styles.addButton}
              onClick={() => setIsAdding(true)}
            >
              + Add card
            </button>
          )}
        </>
      )}
      {column.id !== "backlog" && (
        <>
          {!isAdding ? (
            <button
              className={styles.addButton}
              disabled={!sourceColumn?.tasks.length}
              onClick={() => setIsAdding(true)}
            >
              + Add card
            </button>
          ) : (
            <select
              defaultValue=""
              onChange={(e) => {
                moveTask(prevColumnMap[column.id], column.id, e.target.value);
                setIsAdding(false);
              }}
            >
              <option value="" disabled>
                Select task
              </option>

              {sourceColumn?.tasks.map((task: any) => (
                <option key={task.id} value={task.id}>
                  {task.name}
                </option>
              ))}
            </select>
          )}
        </>
      )}
    </div>
  );
}

export default Column;
