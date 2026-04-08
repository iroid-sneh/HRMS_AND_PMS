import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { Dashboard } from './pages/Dashboard';
import { UpcomingJoinees } from './pages/UpcomingJoinees';
import { EmployeeList } from './pages/EmployeeList';
import { EmployeeProfile } from './pages/EmployeeProfile';
import { LeavePortal } from './pages/LeavePortal';
import { Settings } from './pages/Settings';
import { EmployeeSelfServiceForm } from './components/EmployeeSelfServiceForm';
import { mockNotifications } from './data/mockData';
export function App() {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [notifications, setNotifications] = useState(mockNotifications);
  const handleMarkAllRead = () => {
    setNotifications(
      notifications.map((n) => ({
        ...n,
        read: true
      }))
    );
  };
  return (
    <BrowserRouter>
      <div className="flex h-screen bg-alice overflow-hidden font-sans text-text-main">
        <Routes>
          {/* Standalone Route for Self Service Form */}
          <Route path="/self-service" element={<EmployeeSelfServiceForm />} />

          {/* Admin Layout Routes */}
          <Route
            path="/*"
            element={
            <>
                <Sidebar
                isCollapsed={isSidebarCollapsed}
                toggleCollapse={() =>
                setIsSidebarCollapsed(!isSidebarCollapsed)
                } />
              

                <div className="flex-1 flex flex-col h-screen overflow-hidden relative">
                  <TopBar
                  notifications={notifications}
                  onMarkAllRead={handleMarkAllRead} />
                

                  <main className="flex-1 overflow-y-auto hide-scrollbar">
                    <Routes>
                      <Route path="/" element={<Dashboard />} />
                      <Route path="/joinees" element={<UpcomingJoinees />} />
                      <Route path="/employees" element={<EmployeeList />} />
                      <Route
                      path="/employees/:id"
                      element={<EmployeeProfile />} />
                    
                      <Route path="/leave" element={<LeavePortal />} />
                      <Route path="/settings" element={<Settings />} />
                      <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                  </main>
                </div>
              </>
            } />
          
        </Routes>
      </div>
    </BrowserRouter>);

}