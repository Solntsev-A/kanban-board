import { useParams, useNavigate } from "react-router-dom";
import { ColumnType } from "../../types/types";
import { useState } from "react";
import styles from "./Component.module.css";

type TaskPageProps = {
  columns: ColumnType[];
  updateTask: (taskId: string, description: string) => void;
};

function TaskPage({ columns, updateTask }: TaskPageProps) {
  const { id } = useParams();
  const navigate = useNavigate();

  const task = columns.flatMap((col) => col.tasks).find((t) => t.id === id);

  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState(task?.description || "");

  if (!task) {
    return <div>Task not found</div>;
  }

  return (
    <div className={styles.taskPage}>
      <h2 className={styles.title}>{task.name}</h2>

      {isEditing ? (
        <>
          <textarea
            className={styles.textarea}
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />
          <button
            onClick={() => {
              updateTask(task.id, value);
              setIsEditing(false);
            }}
          >
            Save
          </button>
        </>
      ) : (
        <>
          <p>{task.description || "This task has no description"}</p>
          <button onClick={() => setIsEditing(true)}>Edit</button>
        </>
      )}
      <button
        onClick={() => navigate("/")}
        style={{
          position: "absolute",
          top: 10,
          right: 10,
          fontSize: "18px",
          cursor: "pointer",
        }}
      >
        ✖
      </button>
    </div>
  );
}

export default TaskPage;
