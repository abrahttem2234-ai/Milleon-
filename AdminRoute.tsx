import React from 'react';
import { Navigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export const AdminRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAdmin } = useApp();

  if (!isAdmin) {
    return <Navigate to="/admin" replace />;
  }

  return <>{children}</>;
};
