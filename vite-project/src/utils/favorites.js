const FAVORITES_STORAGE_KEY = 'dinmaegler-favorites';

export const getFavoriteIds = () => {
  if (typeof window === 'undefined') {
    return [];
  }

  try {
    const stored = window.localStorage.getItem(FAVORITES_STORAGE_KEY);
    const parsed = stored ? JSON.parse(stored) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const favoriteIdsToMap = (ids = []) => {
  return ids.reduce((accumulator, id) => {
    accumulator[id] = true;
    return accumulator;
  }, {});
};

export const toggleFavoriteId = (id) => {
  const current = getFavoriteIds();
  const next = current.includes(id)
    ? current.filter((item) => item !== id)
    : [...current, id];

  if (typeof window !== 'undefined') {
    window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(next));
  }

  return next;
};
