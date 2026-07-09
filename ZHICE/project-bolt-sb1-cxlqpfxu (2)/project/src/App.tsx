import React, { useState } from 'react';
import { Brain } from 'lucide-react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { ProjectManager } from './components/ProjectManager';
import { GlobalAIAssistant } from './components/GlobalAIAssistant';
import { APIInterfaceManager } from './components/api/APIInterfaceManager';
import { APICaseManager } from './components/api/APICaseManager';
import { APIFlowOrchestration } from './components/api/APIFlowOrchestration';
import { APIExecutionReports } from './components/api/APIExecutionReports';
import { APIExcelManager } from './components/api/APIExcelManager';
import { UIElementManager } from './components/ui/UIElementManager';
import { UICaseManager } from './components/ui/UICaseManager';
import { UIStepRecorder } from './components/ui/UIStepRecorder';
import { UIExecutionReports } from './components/ui/UIExecutionReports';
import { UIExcelManager } from './components/ui/UIExcelManager';
import { ScheduledTasks } from './components/ScheduledTasks';
import { SystemLogs } from './components/SystemLogs';
import { AIAssistant } from './components/AIAssistant';
import { UserManagement } from './components/UserManagement';

export type ActiveView = 
  | 'projects' 
  | 'api-interfaces' 
  | 'api-cases' 
  | 'api-flows' 
  | 'api-execution' 
  | 'api-excel'
  | 'ui-elements' 
  | 'ui-cases' 
  | 'ui-recorder' 
  | 'ui-execution' 
  | 'ui-excel'
  | 'scheduled' 
  | 'logs' 
  | 'ai' 
  | 'users';

function App() {
  const [activeView, setActiveView] = useState<ActiveView>('projects');
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showAIAssistant, setShowAIAssistant] = useState(false);

  const renderActiveView = () => {
    switch (activeView) {
      case 'projects':
        return <ProjectManager onProjectSelect={setSelectedProject} selectedProject={selectedProject} />;
      case 'api-interfaces':
        return <APIInterfaceManager selectedProject={selectedProject} />;
      case 'api-cases':
        return <APICaseManager selectedProject={selectedProject} />;
      case 'api-flows':
        return <APIFlowOrchestration selectedProject={selectedProject} />;
      case 'api-execution':
        return <APIExecutionReports selectedProject={selectedProject} />;
      case 'api-excel':
        return <APIExcelManager selectedProject={selectedProject} />;
      case 'ui-elements':
        return <UIElementManager selectedProject={selectedProject} />;
      case 'ui-cases':
        return <UICaseManager selectedProject={selectedProject} />;
      case 'ui-recorder':
        return <UIStepRecorder selectedProject={selectedProject} />;
      case 'ui-execution':
        return <UIExecutionReports selectedProject={selectedProject} />;
      case 'ui-excel':
        return <UIExcelManager selectedProject={selectedProject} />;
      case 'scheduled':
        return <ScheduledTasks selectedProject={selectedProject} />;
      case 'logs':
        return <SystemLogs selectedProject={selectedProject} />;
      case 'ai':
        return <AIAssistant selectedProject={selectedProject} />;
      case 'users':
        return <UserManagement />;
      default:
        return <ProjectManager onProjectSelect={setSelectedProject} selectedProject={selectedProject} />;
    }
  };

  return (
    <div className={`min-h-screen flex ${isDarkMode ? 'dark bg-gray-900' : 'bg-gray-50'}`}>
      <Sidebar activeView={activeView} onViewChange={setActiveView} isDarkMode={isDarkMode} />
      <div className="flex-1 flex flex-col">
        <Header 
          selectedProject={selectedProject} 
          isDarkMode={isDarkMode} 
          onToggleDarkMode={() => setIsDarkMode(!isDarkMode)} 
          onToggleAI={() => setShowAIAssistant(!showAIAssistant)}
          showAIAssistant={showAIAssistant}
        />
        <main className="flex-1 overflow-auto">
          {renderActiveView()}
        </main>
      </div>
      
      {/* 全局AI助手 */}
      <GlobalAIAssistant 
        isOpen={showAIAssistant}
        onClose={() => setShowAIAssistant(false)}
        selectedProject={selectedProject}
        currentView={activeView}
        onViewChange={setActiveView}
        isDarkMode={isDarkMode}
      />
      
      {/* 悬浮AI助手按钮 */}
      {!showAIAssistant && (
        <button
          onClick={() => setShowAIAssistant(true)}
          className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center z-40 group"
          title="AI助手 (Ctrl+Shift+A)"
        >
          <Brain className="w-6 h-6 group-hover:scale-110 transition-transform" />
          <div className="absolute -top-2 -right-2 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">
            <span className="text-xs text-white font-bold">AI</span>
          </div>
        </button>
      )}
    </div>
  );
}

export default App;