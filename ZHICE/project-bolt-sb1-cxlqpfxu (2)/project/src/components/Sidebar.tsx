import React, { useState } from 'react';
import { 
  Folder, 
  Globe,
  FileText,
  GitBranch,
  BarChart3,
  FileSpreadsheet,
  Monitor,
  MousePointer,
  Video,
  Clock,
  FileSearch,
  Brain, 
  Users,
  TestTube,
  ChevronDown,
  ChevronRight
} from 'lucide-react';
import { ActiveView } from '../App';

interface SidebarProps {
  activeView: ActiveView;
  onViewChange: (view: ActiveView) => void;
  isDarkMode: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeView, onViewChange, isDarkMode }) => {
  const [expandedSections, setExpandedSections] = useState<string[]>(['api', 'ui']);

  const toggleSection = (section: string) => {
    setExpandedSections(prev => 
      prev.includes(section) 
        ? prev.filter(s => s !== section)
        : [...prev, section]
    );
  };

  const menuItems = [
    { id: 'projects' as ActiveView, icon: Folder, label: '项目管理', color: 'text-blue-600' },
  ];

  const apiMenuItems = [
    { id: 'api-interfaces' as ActiveView, icon: Globe, label: '接口管理', color: 'text-green-600' },
    { id: 'api-cases' as ActiveView, icon: FileText, label: '用例管理', color: 'text-blue-600' },
    { id: 'api-flows' as ActiveView, icon: GitBranch, label: '流程编排', color: 'text-purple-600' },
    { id: 'api-execution' as ActiveView, icon: BarChart3, label: '执行与报告', color: 'text-orange-600' },
    { id: 'api-excel' as ActiveView, icon: FileSpreadsheet, label: 'Excel导入/导出', color: 'text-emerald-600' },
  ];

  const uiMenuItems = [
    { id: 'ui-elements' as ActiveView, icon: Monitor, label: '元素管理', color: 'text-indigo-600' },
    { id: 'ui-cases' as ActiveView, icon: MousePointer, label: '用例管理', color: 'text-cyan-600' },
    { id: 'ui-recorder' as ActiveView, icon: Video, label: '步骤录制', color: 'text-pink-600' },
    { id: 'ui-execution' as ActiveView, icon: BarChart3, label: '执行与报告', color: 'text-orange-600' },
    { id: 'ui-excel' as ActiveView, icon: FileSpreadsheet, label: 'Excel导入/导出', color: 'text-emerald-600' },
  ];

  const otherMenuItems = [
    { id: 'scheduled' as ActiveView, icon: Clock, label: '定时任务', color: 'text-cyan-600' },
    { id: 'logs' as ActiveView, icon: FileSearch, label: '日志', color: 'text-red-600' },
    { id: 'ai' as ActiveView, icon: Brain, label: 'AI助手', color: 'text-pink-600' },
    { id: 'users' as ActiveView, icon: Users, label: '权限协作', color: 'text-indigo-600' },
  ];

  const renderMenuItem = (item: any, level = 0) => {
    const Icon = item.icon;
    const isActive = activeView === item.id;
    
    return (
      <button
        key={item.id}
        onClick={() => onViewChange(item.id)}
        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
          level > 0 ? 'ml-4' : ''
        } ${
          isActive 
            ? `${isDarkMode ? 'bg-blue-900/50 text-blue-400' : 'bg-blue-50 text-blue-600'} border-l-4 border-blue-600` 
            : `${isDarkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-800'}`
        }`}
      >
        <Icon className={`w-5 h-5 ${isActive ? (isDarkMode ? 'text-blue-400' : 'text-blue-600') : (isDarkMode ? 'text-gray-400' : item.color)}`} />
        <span className="font-medium">{item.label}</span>
      </button>
    );
  };

  const renderSection = (title: string, items: any[], sectionKey: string, icon: React.ReactNode) => {
    const isExpanded = expandedSections.includes(sectionKey);
    
    return (
      <div key={sectionKey}>
        <button
          onClick={() => toggleSection(sectionKey)}
          className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-all duration-200 ${
            isDarkMode ? 'text-gray-300 hover:bg-gray-700 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-800'
          }`}
        >
          <div className="flex items-center space-x-3">
            {icon}
            <span className="font-semibold">{title}</span>
          </div>
          {isExpanded ? (
            <ChevronDown className="w-4 h-4" />
          ) : (
            <ChevronRight className="w-4 h-4" />
          )}
        </button>
        {isExpanded && (
          <div className="ml-2 space-y-1">
            {items.map(item => renderMenuItem(item, 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className={`w-64 shadow-lg border-r ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
      <div className={`p-6 border-b ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
            <TestTube className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>瑞辉智测</h1>
            <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>智能测试平台</p>
          </div>
        </div>
      </div>
      
      <nav className="p-4 space-y-2">
        {menuItems.map(item => renderMenuItem(item))}
        
        {renderSection(
          'API自动化', 
          apiMenuItems, 
          'api', 
          <Globe className={`w-5 h-5 ${isDarkMode ? 'text-gray-400' : 'text-green-600'}`} />
        )}
        
        {renderSection(
          'UI自动化', 
          uiMenuItems, 
          'ui', 
          <Monitor className={`w-5 h-5 ${isDarkMode ? 'text-gray-400' : 'text-indigo-600'}`} />
        )}
        
        {otherMenuItems.map(item => renderMenuItem(item))}
      </nav>
    </div>
  );
};