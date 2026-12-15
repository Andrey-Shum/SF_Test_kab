export interface Task {
  id: string;
  name: string;
  description: string;
}

export interface BoardColumn {
  id: string;
  title: string;
  tasks: Task[];
}
