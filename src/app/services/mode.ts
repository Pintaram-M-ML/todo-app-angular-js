export const MODE_NONE = 'none';
export const MODE_SEARCH = 'search';
export const MODE_CREATE = 'create';

const KEY_SLASH = 191;  // '/' key
const KEY_N = 78;       // 'N' key
const KEY_ESCAPE = 27;  // 'Esc' key

export function getNextModeByKey(current: string, keyPressed: number): string {
  switch (current) {
    case MODE_NONE:
      if (keyPressed === KEY_SLASH) return MODE_SEARCH;
      if (keyPressed === KEY_N) return MODE_CREATE;
      break;

    default:
      if (keyPressed === KEY_ESCAPE) return MODE_NONE;
  }

  return current;
}

