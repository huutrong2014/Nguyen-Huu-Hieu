import React, { createContext, useContext, useState, useEffect } from 'react';
import { NewsArticle } from './types';
import { db, handleFirestoreError, OperationType } from './firebase';
import { collection, onSnapshot, doc, setDoc, deleteDoc, query, where } from 'firebase/firestore';
import { useAuth } from './AuthContext';

interface NewsContextType {
  news: NewsArticle[];
  addNews: (article: NewsArticle) => Promise<void>;
  updateNews: (article: NewsArticle) => Promise<void>;
  deleteNews: (id: string) => Promise<void>;
}

const NewsContext = createContext<NewsContextType | null>(null);

export function NewsProvider({ children }: { children: React.ReactNode }) {
  const [news, setNews] = useState<NewsArticle[]>([]);
  const { isAuthenticated, loading } = useAuth();

  useEffect(() => {
    if (loading) return;

    const colRef = collection(db, 'news');
    let q = colRef as any;
    
    if (!isAuthenticated) {
      q = query(colRef, where('isPublished', '==', true));
    }

    const unsubscribe = onSnapshot(q, (snapshot: any) => {
      const data: NewsArticle[] = [];
      snapshot.forEach((doc: any) => {
        data.push({ id: doc.id, ...doc.data() } as NewsArticle);
      });
      data.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
      setNews(data);
    }, (error: any) => {
      handleFirestoreError(error, OperationType.LIST, 'news');
    });

    return unsubscribe;
  }, [isAuthenticated, loading]);

  const addNews = async (article: NewsArticle) => {
    try {
      const { id, ...data } = article;
      await setDoc(doc(db, 'news', id), data);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `news/${article.id}`);
    }
  };

  const updateNews = async (article: NewsArticle) => {
    try {
      const { id, ...data } = article;
      await setDoc(doc(db, 'news', id), data, { merge: true });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `news/${article.id}`);
    }
  };

  const deleteNews = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'news', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `news/${id}`);
    }
  };

  return (
    <NewsContext.Provider value={{ news, addNews, updateNews, deleteNews }}>
      {children}
    </NewsContext.Provider>
  );
}

export function useNews() {
  const context = useContext(NewsContext);
  if (!context) {
    throw new Error('useNews must be used within a NewsProvider');
  }
  return context;
}


