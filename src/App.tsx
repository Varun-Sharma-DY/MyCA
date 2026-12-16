import React from 'react';
import { AuthProvider } from './context/AuthContext';
import { BusinessProvider } from './context/BusinessContext';
import { PermissionProvider } from './context/PermissionContext';
import { AppRoutes } from './routes/AppRoutes';

export default function App() {
  return (
    <AuthProvider>
      <BusinessProvider>
        <PermissionProvider>
          <AppRoutes />
        </PermissionProvider>
      </BusinessProvider>
    </AuthProvider>
  );
}
