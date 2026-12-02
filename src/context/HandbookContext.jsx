import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { PAGES } from '../data/pagesConfig';

const HandbookContext = createContext(null);

const STORAGE_KEYS = {
  completed: 'handbook_completed_pages_v1',
  bookmarks: 'handbook_bookmarked_pages_v1',
};

function readStorageArray(key, fallback = []) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

export function HandbookProvider({ children }) {
  const [completedPages, setCompletedPages] = useState(() =>
    readStorageArray(STORAGE_KEYS.completed, ['home'])
  );
  const [bookmarkedPages, setBookmarkedPages] = useState(() =>
    readStorageArray(STORAGE_KEYS.bookmarks, [])
  );
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.completed, JSON.stringify(completedPages));
    } catch {
      // Ignore storage quota errors
    }
  }, [completedPages]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.bookmarks, JSON.stringify(bookmarkedPages));
    } catch {
      // Ignore storage quota errors
    }
  }, [bookmarkedPages]);

  // Global Ctrl+K / Cmd+K search shortcut
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const markVisited = useCallback((pageId) => {
    if (!pageId) return;
    setCompletedPages((prev) => (prev.includes(pageId) ? prev : [...prev, pageId]));
  }, []);

  const toggleCompleted = useCallback((pageId) => {
    setCompletedPages((prev) =>
      prev.includes(pageId) ? prev.filter((id) => id !== pageId) : [...prev, pageId]
    );
  }, []);

  const toggleBookmark = useCallback((pageId) => {
    setBookmarkedPages((prev) =>
      prev.includes(pageId) ? prev.filter((id) => id !== pageId) : [...prev, pageId]
    );
  }, []);

  const validCompletedCount = completedPages.filter((id) =>
    PAGES.some((p) => p.id === id)
  ).length;

  return (
    <HandbookContext.Provider
      value={{
        completedPages,
        bookmarkedPages,
        validCompletedCount,
        totalPages: PAGES.length,
        searchOpen,
        setSearchOpen,
        mobileSidebarOpen,
        setMobileSidebarOpen,
        markVisited,
        toggleCompleted,
        toggleBookmark,
      }}
    >
      {children}
    </HandbookContext.Provider>
  );
}

export function useHandbook() {
  const ctx = useContext(HandbookContext);
  if (!ctx) throw new Error('useHandbook must be used within HandbookProvider');
  return ctx;
}
