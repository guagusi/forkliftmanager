import React from 'react';
import { LayoutDashboard, Truck, CalendarClock, Settings } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  onTabChange: (tabId: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, onTabChange }) => {
  const navItems = [
    { id: 'dashboard', label: '监控', icon: <LayoutDashboard size={24} /> },
    { id: 'fleet', label: '管理', icon: <Truck size={24} /> },
    { id: 'schedule', label: '调度', icon: <CalendarClock size={24} /> },
  ];

  return (
    <div className="flex flex-col h-screen bg-gray-100 font-sans text-gray-900">
      {/* Header */}
      <header className="bg-industrial-900 text-white p-4 shadow-md z-10 sticky top-0">
        <div className="flex justify-between items-center max-w-7xl mx-auto">
          <div className="flex items-center space-x-2">
            <div className="bg-industrial-500 p-1.5 rounded text-black font-bold">FL</div>
            <h1 className="text-lg font-bold tracking-wide">叉车管家 Pro</h1>
          </div>
          <div className="text-xs text-gray-400">
            {new Date().toLocaleDateString()}
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto no-scrollbar pb-20 p-4 max-w-7xl mx-auto w-full">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-20 pb-safe">
        <div className="flex justify-around items-center h-16 max-w-7xl mx-auto">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors ${
                activeTab === item.id
                  ? 'text-industrial-600'
                  : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              {item.icon}
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
};

export default Layout;