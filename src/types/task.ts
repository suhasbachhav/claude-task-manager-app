/**
 * Task type definition for the task management app
 */
export type TaskStatus = 'todo' | 'in-progress' | 'completed';
export type TaskPriority = 'low' | 'medium' | 'high';

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate?: string;
  createdAt: string;
  updatedAt: string;
  tags?: string[];
}

export interface FilterCriteria {
  status?: TaskStatus | TaskStatus[];
  priority?: TaskPriority | TaskPriority[];
  searchTerm?: string;
  tags?: string[];
  dueDateFrom?: string;
  dueDateTo?: string;
}
