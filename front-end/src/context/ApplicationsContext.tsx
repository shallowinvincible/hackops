import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { Application } from '../types';
import { useAuth } from './AuthContext';

interface ApplicationsContextType {
  applications: Application[];
  addApplication: (app: Omit<Application, 'id' | 'appliedAt' | 'status' | 'isDone'> & { status?: Application['status'] }) => void;
  toggleDone: (id: string) => void;
  updateStatus: (id: string, status: Application['status']) => void;
  hasApplied: (jobTitle: string, company: string) => boolean;
}

const ApplicationsContext = createContext<ApplicationsContextType | undefined>(undefined);

export const useApplications = () => {
  const ctx = useContext(ApplicationsContext);
  if (!ctx) throw new Error('useApplications must be used within ApplicationsProvider');
  return ctx;
};

const STORAGE_PREFIX = 'applications:';

export const ApplicationsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [applications, setApplications] = useState<Application[]>([]);
  const { user } = useAuth();
  const API_BASE = '';

  useEffect(() => {
    const fetchApps = async () => {
      if (!user) {
        setApplications([]);
        return;
      }
      // Use localStorage per-user cache (mock mode)
      try {
        const key = `${STORAGE_PREFIX}${user.id}`;
        const stored = localStorage.getItem(key);
        if (stored) {
          setApplications(JSON.parse(stored));
        } else {
          setApplications([]);
        }
      } catch {
        setApplications([]);
      }
    };
    fetchApps();
  }, [user]);

  useEffect(() => {
    // localStorage fallback cache per user for quick load (non-source of truth)
    if (!user) return;
    const key = `${STORAGE_PREFIX}${user.id}`;
    localStorage.setItem(key, JSON.stringify(applications));
  }, [applications, user]);

  const addApplication: ApplicationsContextType['addApplication'] = (app) => {
    if (hasApplied(app.jobTitle, app.company)) {
      return;
    }
    const newApp: Application = {
      id: Math.random().toString(36).slice(2),
      jobTitle: app.jobTitle,
      company: app.company,
      location: app.location,
      salaryRange: app.salaryRange,
      appliedAt: new Date().toISOString(),
      status: app.status ?? 'Applied',
      isDone: false,
    };
    setApplications((prev) => [newApp, ...prev]);
  };

  const toggleDone = (id: string) => {
    setApplications((prev) => prev.map((a) => (a.id === id ? { ...a, isDone: !a.isDone } : a)));
    // mock mode: local only
  };

  const updateStatus = (id: string, status: Application['status']) => {
    setApplications((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));
    // mock mode: local only
  };

  const hasApplied = (jobTitle: string, company: string) => {
    const normalizedTitle = jobTitle.trim().toLowerCase();
    const normalizedCompany = company.trim().toLowerCase();
    return applications.some(
      (a) => a.jobTitle.trim().toLowerCase() === normalizedTitle && a.company.trim().toLowerCase() === normalizedCompany
    );
  };

  const value = useMemo(
    () => ({ applications, addApplication, toggleDone, updateStatus, hasApplied }),
    [applications]
  );

  return <ApplicationsContext.Provider value={value}>{children}</ApplicationsContext.Provider>;
};


