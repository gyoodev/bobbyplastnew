
"use client";

import { createContext, useContext, ReactNode, Dispatch, SetStateAction } from 'react';

type AdminContextType = {
  setPageTitle: Dispatch<SetStateAction<string>>;
};

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export const AdminProvider = ({ children, setPageTitle }: { children: ReactNode, setPageTitle: Dispatch<SetStateAction<string>> }) => {
  return (
    <AdminContext.Provider value={{ setPageTitle }}>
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
