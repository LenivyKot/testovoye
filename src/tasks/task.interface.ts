import { TaskStatus } from './dto/task.dto';

export interface Task {
  id: number;
  title: string;
  description?: string;
  status: TaskStatus;
}   