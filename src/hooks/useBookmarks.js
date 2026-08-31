import { useCallback } from 'react';
import useLocalStorage from './useLocalStorage';
import { STORAGE_KEYS } from '../utils/storage';

/**
 * useBookmarks
 * Tracks bookmarked question IDs in localStorage, independent of the
 * static question bank data itself.
 */
export default function useBookmarks() {
  const [bookmarkedIds, setBookmarkedIds] = useLocalStorage(STORAGE_KEYS.BOOKMARKS, []);

  const isBookmarked = useCallback((id) => bookmarkedIds.includes(id), [bookmarkedIds]);

  const toggleBookmark = useCallback(
    (id) => {
      setBookmarkedIds((prev) =>
        prev.includes(id) ? prev.filter((existing) => existing !== id) : [...prev, id]
      );
    },
    [setBookmarkedIds]
  );

  return { bookmarkedIds, isBookmarked, toggleBookmark };
}
