export interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

/**
 * Get the list of todo items.
 */
export function getAll(): Todo[] {
  return [
    {
      id: 1,
      text: 'Learn Javascript',
      completed: false
    },
    {
      id: 2,
      text: 'Learn React',
      completed: false
    },
    {
      id: 3,
      text: 'Build a React App',
      completed: false
    }
  ];
}

export function getItemById(itemId: number): Todo | undefined {
  return getAll().find(item => item.id === itemId);
}

export function updateStatus(items: Todo[], itemId: number, completed: boolean): Todo[] {
  const index = items.findIndex(item => item.id === itemId);

  if (index === -1) return items;

  const newItems = [...items];
  newItems[index] = { ...newItems[index], completed };
  return newItems;
}

let todoCounter = 1;

function getNextId(): number {
  return getAll().length + todoCounter++;
}

export function addToList(list: Todo[], data: Partial<Todo>): Todo[] {
  const item: Todo = {
    id: getNextId(),
    text: data.text || '',
    completed: data.completed || false
  };

  return list.concat([item]);
}
