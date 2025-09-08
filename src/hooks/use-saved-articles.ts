import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '@/context/auth-context';

export function useSavedArticles() {
  const { user } = useAuth();
  const [savedArticleIds, setSavedArticleIds] = useState<Set<string>>(new Set());
  const [isLoaded, setIsLoaded] = useState(false);

  const getStorageKey = useCallback(() => {
    if (!user) return null;
    return `thenewsroom-saved-articles-${user.uid}`;
  }, [user]);

  useEffect(() => {
    const storageKey = getStorageKey();
    if (!storageKey) {
      setSavedArticleIds(new Set());
      setIsLoaded(true);
      return;
    }

    try {
      const item = window.localStorage.getItem(storageKey);
      if (item) {
        setSavedArticleIds(new Set(JSON.parse(item)));
      } else {
        setSavedArticleIds(new Set());
      }
    } catch (error) {
      console.error('Failed to load saved articles from localStorage', error);
      setSavedArticleIds(new Set());
    } finally {
      setIsLoaded(true);
    }
  }, [getStorageKey]);

  const updateLocalStorage = useCallback((ids: Set<string>) => {
    const storageKey = getStorageKey();
    if (!storageKey) return;
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(Array.from(ids)));
    } catch (error) {
      console.error('Failed to save articles to localStorage', error);
    }
  }, [getStorageKey]);

  const toggleSaveArticle = useCallback((id: string) => {
    const storageKey = getStorageKey();
    if (!storageKey) return;

    setSavedArticleIds(prevIds => {
      const newIds = new Set(prevIds);
      if (newIds.has(id)) {
        newIds.delete(id);
      } else {
        newIds.add(id);
      }
      updateLocalStorage(newIds);
      return newIds;
    });
  }, [updateLocalStorage, getStorageKey]);

  const isArticleSaved = useCallback((id: string) => {
    return savedArticleIds.has(id);
  }, [savedArticleIds]);

  return { 
    savedArticleIds: Array.from(savedArticleIds), 
    isArticleSaved, 
    toggleSaveArticle, 
    isLoaded 
  };
}
