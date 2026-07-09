import React from 'react';
import { Bell, User, Search, ChevronDown, Moon, Sun, Download, Brain } from 'lucide-react';

interface HeaderProps {
  selectedProject: string | null;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  onToggleAI: () => void;
  showAIAssistant: boolean;
}

export const Header: React.FC<HeaderProps> = ({ selectedProject, isDarkMode, onToggleDarkMode, onToggleAI, showAIAssistant }) => {
  return (
    <header className={`shadow-sm border-b px-6 py-4 ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className={`w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`} />
            <input
              type="text"
              placeholder="搜索项目、用例或报告..."
              className={`pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-96 ${
                isDarkMode 
                  ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                  : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
              }`}
            />
          </div>
          {selectedProject && (
            <div className={`flex items-center space-x-2 px-3 py-1 rounded-lg ${isDarkMode ? 'bg-blue-900/50' : 'bg-blue-50'}`}>
              <span className={`text-sm font-medium ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`}>当前项目:</span>
              <span className={`text-sm font-semibold ${isDarkMode ? 'text-blue-300' : 'text-blue-800'}`}>{selectedProject}</span>
            </div>
          )}
        </div>
        
        <div className="flex items-center space-x-4">
          <button className="flex items-center space-x-2 bg-green-600 text-white px-3 py-2 rounded-lg hover:bg-green-700 transition-colors text-sm">
            <Download className="w-4 h-4" />
            <span>一键导出</span>
          </button>
          
          <button 
            onClick={onToggleAI}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
              showAIAssistant 
                ? 'bg-purple-600 text-white' 
                : `${isDarkMode ? 'text-gray-300 hover:text-white hover:bg-gray-700' : 'text-gray-600 hover:text-gray-800 hover:bg-gray-100'}`
            }`}
            title="AI助手 (Ctrl+Shift+A)"
          >
            <Brain className="w-5 h-5" />
            <span className="font-medium">AI助手</span>
            <div className="w-2 h-2 bg-red-500 rounded-full"></div>
          </button>
          
          <button 
            onClick={onToggleDarkMode}
            className={`p-2 rounded-lg transition-colors ${
              isDarkMode 
                ? 'text-gray-300 hover:text-white hover:bg-gray-700' 
                : 'text-gray-600 hover:text-gray-800 hover:bg-gray-100'
            }`}
          >
            {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          
          <button className={`relative p-2 rounded-lg transition-colors ${
            isDarkMode 
              ? 'text-gray-300 hover:text-white hover:bg-gray-700' 
              : 'text-gray-600 hover:text-gray-800 hover:bg-gray-100'
          }`}>
            <Bell className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
          </button>
          
          <div className={`flex items-center space-x-2 p-2 rounded-lg cursor-pointer transition-colors ${
            isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
          }`}>
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
              <User className="w-4 h-4 text-white" />
            </div>
            <span className={`text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>管理员</span>
            <ChevronDown className={`w-4 h-4 ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`} />
          </div>
        </div>
      </div>
    </header>
  );
};