import { useState } from 'react';
import { Navbar } from './Navbar';
import { Sidebar } from './Sidebar';
import './MainLayout.css';

interface MainLayoutProps {
  children?: React.ReactNode;
  activeView?: string;
  onViewChange?: (view: string) => void;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children, activeView = 'odontograma', onViewChange }) => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  const handleViewChange = (view: string) => {
    if (onViewChange) {
      onViewChange(view);
    }
  };

  return (
    <div className="main-layout">
      <Navbar onToggleSidebar={toggleSidebar} />
      <Sidebar 
        isCollapsed={isSidebarCollapsed} 
        activeView={activeView}
        onViewChange={handleViewChange}
      />
      <main className={`main-content ${isSidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
        {children}
      </main>
    </div>
  );
};
