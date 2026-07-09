import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import ProjectManager from './components/ProjectManager';
import { MessageCircle } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('projects');
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  const renderContent = () => {
    switch (activeTab) {
      case 'projects':
        return <ProjectManager selectedProject={selectedProject} setSelectedProject={setSelectedProject} />;
      case 'api':
        return <div className="p-6"><h2 className="text-xl font-bold">API自动化测试</h2><p>API测试功能开发中...</p></div>;
      case 'ui':
        return <div className="p-6"><h2 className="text-xl font-bold">UI自动化测试</h2><p>UI测试功能开发中...</p></div>;
      case 'performance':
        return <div className="p-6"><h2 className="text-xl font-bold">性能测试</h2><p>性能测试功能开发中...</p></div>;
      case 'scheduler':
        return <div className="p-6"><h2 className="text-xl font-bold">测试调度</h2><p>测试调度功能开发中...</p></div>;
      case 'execution':
        return <div className="p-6"><h2 className="text-xl font-bold">定时任务</h2><p>定时任务功能开发中...</p></div>;
      case 'reports':
        return <div className="p-6"><h2 className="text-xl font-bold">执行与报告</h2><p>报告功能开发中...</p></div>;
      case 'excel':
        return <div className="p-6"><h2 className="text-xl font-bold">Excel导入/导出</h2><p>Excel功能开发中...</p></div>;
      case 'config':
        return <div className="p-6"><h2 className="text-xl font-bold">中断测试</h2><p>配置功能开发中...</p></div>;
      case 'logs':
        return <div className="p-6"><h2 className="text-xl font-bold">日志</h2><p>日志功能开发中...</p></div>;
      case 'ai':
        return <div className="p-6"><h2 className="text-xl font-bold">AI助手</h2><p>AI助手功能开发中...</p></div>;
      case 'analysis':
        return <div className="p-6"><h2 className="text-xl font-bold">数据分析</h2><p>数据分析功能开发中...</p></div>;
      case 'system':
        return <div className="p-6"><h2 className="text-xl font-bold">系统配置</h2><p>系统配置功能开发中...</p></div>;
      default:
        return <ProjectManager selectedProject={selectedProject} setSelectedProject={setSelectedProject} />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="flex-1 flex flex-col">
        <main className="flex-1 overflow-auto">
          {renderContent()}
        </main>
      </div>

      {/* Simple AI Assistant Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <button className="w-14 h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg flex items-center justify-center transition-all duration-200 hover:scale-105">
          <MessageCircle className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};

export default App;