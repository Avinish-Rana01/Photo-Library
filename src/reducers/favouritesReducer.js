const STORAGE_KEY = 'celebrare_favourites';

/**
 * Loads favourite IDs from localStorage.
 * @returns {Set<string>}
 */
export function loadFavouritesFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return new Set();
    return new Set(JSON.parse(raw));
  } catch {
    return new Set();
  }
}

/**
 * Persists favourite IDs to localStorage.
 * @param {Set<string>} favourites
 */
export function saveFavouritesToStorage(favourites) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...favourites]));
  } catch {
    // silently fail if localStorage is unavailable
  }
}

/**
 * Reducer for managing favourited photo IDs.
 * State: Set<string> of photo IDs.
 * Actions:
 *   - { type: 'TOGGLE_FAVOURITE', payload: string }
 */
export function favouritesReducer(state, action) {
  switch (action.type) {
    case 'TOGGLE_FAVOURITE': {
      const newState = new Set(state);
      if (newState.has(action.payload)) {
        newState.delete(action.payload);
      } else {
        newState.add(action.payload);
      }
      return newState;
    }
    default:
      return state;
  }
}
