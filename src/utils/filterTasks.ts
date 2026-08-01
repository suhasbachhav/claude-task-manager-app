import { Task, FilterCriteria } from '../types/task';

/**
 * Filters an array of tasks based on the provided criteria
 * @param tasks - Array of tasks to filter
 * @param criteria - Filter criteria to apply
 * @returns Filtered array of tasks
 */
export function filterTasks(tasks: Task[], criteria: FilterCriteria): Task[] {
  return tasks.filter((task) => {
    // Filter by status
    if (criteria.status) {
      const statusArray = Array.isArray(criteria.status)
        ? criteria.status
        : [criteria.status];
      if (!statusArray.includes(task.status)) {
        return false;
      }
    }

    // Filter by priority
    if (criteria.priority) {
      const priorityArray = Array.isArray(criteria.priority)
        ? criteria.priority
        : [criteria.priority];
      if (!priorityArray.includes(task.priority)) {
        return false;
      }
    }

    // Filter by search term (searches title and description)
    if (criteria.searchTerm) {
      const searchLower = criteria.searchTerm.toLowerCase();
      const titleMatch = task.title.toLowerCase().includes(searchLower);
      const descriptionMatch = task.description
        ? task.description.toLowerCase().includes(searchLower)
        : false;
      if (!titleMatch && !descriptionMatch) {
        return false;
      }
    }

    // Filter by tags (task must have at least one matching tag)
    if (criteria.tags && criteria.tags.length > 0) {
      const taskTags = task.tags || [];
      const hasMatchingTag = criteria.tags.some((tag) =>
        taskTags.includes(tag)
      );
      if (!hasMatchingTag) {
        return false;
      }
    }

    // Filter by due date range
    if (criteria.dueDateFrom) {
      if (!task.dueDate || task.dueDate < criteria.dueDateFrom) {
        return false;
      }
    }

    if (criteria.dueDateTo) {
      if (!task.dueDate || task.dueDate > criteria.dueDateTo) {
        return false;
      }
    }

    return true;
  });
}

/**
 * Returns tasks that match a single status
 * @param tasks - Array of tasks to filter
 * @param status - Task status to filter by
 * @returns Filtered array of tasks
 */
export function filterByStatus(tasks: Task[], status: string): Task[] {
  return tasks.filter((task) => task.status === status);
}

/**
 * Returns tasks that match a single priority
 * @param tasks - Array of tasks to filter
 * @param priority - Task priority to filter by
 * @returns Filtered array of tasks
 */
export function filterByPriority(tasks: Task[], priority: string): Task[] {
  return tasks.filter((task) => task.priority === priority);
}

/**
 * Returns tasks that match a search term
 * @param tasks - Array of tasks to filter
 * @param searchTerm - Search term to filter by
 * @returns Filtered array of tasks
 */
export function filterBySearchTerm(tasks: Task[], searchTerm: string): Task[] {
  const lowerSearch = searchTerm.toLowerCase();
  return tasks.filter(
    (task) =>
      task.title.toLowerCase().includes(lowerSearch) ||
      (task.description && task.description.toLowerCase().includes(lowerSearch))
  );
}
