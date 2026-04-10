export type Task = {
  id: string;
  name: string;
  description?: string;
};

export type ColumnType = {
  id: string;
  title: string;
  tasks: Task[];
};
