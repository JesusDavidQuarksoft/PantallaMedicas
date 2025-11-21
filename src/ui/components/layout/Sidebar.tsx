import './Sidebar.css';

interface MenuItem {
  id: string;
  label: string;
  icon?: string;
}

interface SidebarProps {
  isCollapsed: boolean;
  activeView: string;
  onViewChange: (view: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isCollapsed, activeView, onViewChange }) => {
  const menuItems: MenuItem[] = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'pacientes', label: 'Pacientes' },
    { id: 'evaluacion', label: 'Evaluación' },
    { id: 'odontograma', label: 'Odontograma' },
    { id: 'urgencias', label: 'Urgencias' },
  ];

  return (
    <aside className={`sidebar ${isCollapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        <div className="logo">
          {!isCollapsed && <span className="logo-text">Medical App</span>}
        </div>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <button
            key={item.id}
            className={`nav-item ${activeView === item.id ? 'active' : ''}`}
            onClick={() => onViewChange(item.id)}
          >
            {item.icon && <span className="nav-icon">{item.icon}</span>}
            {!isCollapsed && <span className="nav-label">{item.label}</span>}
          </button>
        ))}
      </nav>
    </aside>
  );
};
