import { useState } from 'react';
import './Tabs.css';

interface TabItem {
  id: string;
  label: string;
  content: React.ReactNode;
}

interface TabsProps {
  items: TabItem[];
  defaultActiveKey?: string;
}

export const Tabs: React.FC<TabsProps> = ({ items, defaultActiveKey }) => {
  const [activeKey, setActiveKey] = useState(defaultActiveKey || items[0]?.id);

  const activeTab = items.find((item) => item.id === activeKey);

  return (
    <div className="tabs-container">
      <div className="tabs-header">
        {items.map((item) => (
          <button
            key={item.id}
            className={`tab-item ${activeKey === item.id ? 'active' : ''}`}
            onClick={() => setActiveKey(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="tabs-content">{activeTab?.content}</div>
    </div>
  );
};
