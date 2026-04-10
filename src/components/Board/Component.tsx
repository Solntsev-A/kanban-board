import Column from "../Column/Component";
import { ColumnType } from "../../types/types";
import styles from "./Component.module.css";

type BoardProps = {
  columns: ColumnType[];
  addTask: (title: string) => void;
  moveTask: (sourceId: string, targetId: string, taskId: string) => void;
};

function Board({ columns, addTask, moveTask }: BoardProps) {
  return (
    <div className={styles.board}>
      {columns.map((column) => (
        <Column
          key={column.id}
          column={column}
          addTask={addTask}
          moveTask={moveTask}
          allColumns={columns}
        />
      ))}
    </div>
  );
}

export default Board;
