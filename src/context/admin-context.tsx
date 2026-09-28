
"use client";

import { createContext, useContext, ReactNode, Dispatch, SetStateAction } from 'react';
import type { User } from 'firebase/auth';

export type AdminContextType = {
  pageTitle?: string;
  setPageTitle: Dispatch<SetStateAction<string>>;
  user?: User | null;
  userRole?: 'Admin' | 'Developer' | null;
  newCounts?: {
    submissions: number;
    offers: number;
    testimonials: number;
  };
};

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export const AdminProvider = ({
  children,
  setPageTitle,
  pageTitle = "Dashboard",
  user = null,
  userRole = null,
  newCounts = { submissions: 0, offers: 0, testimonials: 0 }
}: {
  children: ReactNode;
  setPageTitle: Dispatch<SetStateAction<string>>;
  pageTitle?: string;
  user?: User | null;
  userRole?: 'Admin' | 'Developer' | null;
  newCounts?: { submissions: number; offers: number; testimonials: number };
}) => {
  return (
    <AdminContext.Provider value={{ setPageTitle, pageTitle, user, userRole, newCounts }}>
      {children}
    </AdminContext.Provider>
  );
};

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (context === undefined) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
};
