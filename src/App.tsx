import React from 'react';
import { AuthProvider } from './context/AuthContext';
import { BusinessProvider } from './context/BusinessContext';
import { PermissionProvider } from './context/PermissionContext';
import { AppRoutes } from './routes/AppRoutes';
import { useSpotlight } from './components/ui/useSpotlight';
import { SpatialNavigation } from './components/ui/SpatialNavigation';

export default function App() {
  useSpotlight();
  return (
    <AuthProvider>
      <BusinessProvider>
        <PermissionProvider>
          <AppRoutes />
          <SpatialNavigation />
        </PermissionProvider>
      </BusinessProvider>
    </AuthProvider>
  );
}
