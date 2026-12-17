import React from 'react';
import { AuthProvider } from './context/AuthContext';
import { BusinessProvider } from './context/BusinessContext';
import { PermissionProvider } from './context/PermissionContext';
import { AppRoutes } from './routes/AppRoutes';
import { useSpotlight } from './components/ui/useSpotlight';
import { SpatialNavigation } from './components/ui/SpatialNavigation';
import { FocusGlide } from './components/ui/FocusGlide';

export default function App() {
  useSpotlight();
  return (
    <AuthProvider>
      <BusinessProvider>
        <PermissionProvider>
          <AppRoutes />
          <SpatialNavigation />
          <FocusGlide />
        </PermissionProvider>
      </BusinessProvider>
    </AuthProvider>
  );
}
