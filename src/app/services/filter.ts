export const FILTER_ALL = 'all';
export const FILTER_ACTIVE = 'active';
export const FILTER_COMPLETED = 'completed';

export interface TodoItem {
  id: number;
  text: string;
  completed: boolean;
}

export function applyFilter(list: TodoItem[], filter: string): TodoItem[] {
  switch (filter) {
    case FILTER_COMPLETED:
      return list.filter(item => item.completed === true);

    case FILTER_ACTIVE:
      return list.filter(item => item.completed !== true);

    default:
      return list;
  }
}

export function search(list: TodoItem[], query: string): TodoItem[] {
  const q = query.trim().toLowerCase();

  return list.filter(({ text }) => text.toLowerCase().includes(q));
}

export function getOptions(): { [key: string]: string } {
  return {
    [FILTER_ALL]: 'All',
    [FILTER_ACTIVE]: 'Active',
    [FILTER_COMPLETED]: 'Completed'
  };
}

