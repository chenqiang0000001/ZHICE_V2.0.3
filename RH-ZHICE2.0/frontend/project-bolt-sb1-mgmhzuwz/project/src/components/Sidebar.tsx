import React from 'react';
import { 
  Home, 
  Zap, 
  TestTube, 
  Monitor, 
  Calendar, 
  FileText, 
  Upload, 
  MousePointer, 
  Settings, 
  BarChart3, 
  Users, 
  HelpCircle,
  Bot
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'projects', label: '项目管理', icon: Home },
    { id: 'api', label: 'API自动化', icon: Zap, hasSubmenu: true },
    { id: 'ui', label: 'UI自动化', icon: MousePointer, hasSubmenu: true },
    { id: 'performance', label: '性能测试', icon: BarChart3 },
    { id: 'scheduler', label: '测试调度', icon: Calendar },
    { id: 'execution', label: '定时任务', icon: TestTube },
    { id: 'reports', label: '执行与报告', icon: FileText },
    { id: 'excel', label: 'Excel导入/导出', icon: Upload },
    { id: 'config', label: '中断测试', icon: Settings },
    { id: 'logs', label: '日志', icon: Monitor },
    { id: 'ai', label: 'AI助手', icon: Bot },
    { id: 'analysis', label: '数据分析', icon: BarChart3 },
    { id: 'system', label: '系统配置', icon: Settings },
  ];

  return (
    <div className="w-64 bg-white border-r border-gray-200 h-full flex flex-col">
      {/* Logo */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <TestTube className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-gray-900">瑞辉智测</h1>
            <p className="text-xs text-gray-500">智能测试平台</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                isActive
                  ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-blue-700' : 'text-gray-500'}`} />
              <span className="text-sm font-medium">{item.label}</span>
              {item.hasSubmenu && (
                <div className="ml-auto">
                  <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                </div>
              )}
            </button>
          );
        })}
      </nav>

      {/* User Info */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
            <Users className="w-4 h-4 text-gray-600" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-900">管理员</p>
            <p className="text-xs text-gray-500">admin@rh.com</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
