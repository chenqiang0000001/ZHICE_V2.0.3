import React, { useState } from 'react';
import { Zap, Play, Pause, Settings, Calendar, Clock, CheckCircle, XCircle, AlertTriangle, Globe, Monitor, Code, FileText } from 'lucide-react';

interface AutomationSuite {
  id: string;
  name: string;
  type: 'api' | 'ui' | 'mixed';
  testCases: number;
  lastRun: string;
  status: 'running' | 'completed' | 'failed' | 'scheduled';
  passRate: number;
  duration: number;
  schedule: string;
}

interface AutomationTestingProps {
  selectedProject: string | null;
}

export const AutomationTesting: React.FC<AutomationTestingProps> = ({ selectedProject }) => {
  const [automationSuites] = useState<AutomationSuite[]>([
    {
      id: '1',
      name: 'API自动化回归测试',
      type: 'api',
      testCases: 156,
      lastRun: '2025-01-20 10:30',
      status: 'completed',
      passRate: 94.2,
      duration: 245,
      schedule: '每日 02:00'
    },
    {
      id: '2',
      name: 'UI端到端测试',
      type: 'ui',
      testCases: 45,
      lastRun: '2025-01-20 09:15',
      status: 'running',
      passRate: 88.9,
      duration: 1200,
      schedule: '每周一 06:00'
    },
    {
      id: '3',
      name: '混合场景测试',
      type: 'mixed',
      testCases: 78,
      lastRun: '2025-01-19 22:00',
      status: 'failed',
      passRate: 76.9,
      duration: 890,
      schedule: '手动执行'
    },
    {
      id: '4',
      name: '冒烟测试套件',
      type: 'api',
      testCases: 23,
      lastRun: '2025-01-20 08:00',
      status: 'scheduled',
      passRate: 100,
      duration: 120,
      schedule: '每小时执行'
    }
  ]);

  const [activeTab, setActiveTab] = useState<'suites' | 'scheduler' | 'config'>('suites');

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'api': return <Globe className="w-5 h-5 text-blue-600" />;
      case 'ui': return <Monitor className="w-5 h-5 text-green-600" />;
      case 'mixed': return <Code className="w-5 h-5 text-purple-600" />;
      default: return <FileText className="w-5 h-5 text-gray-600" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'api': return 'bg-blue-100 text-blue-800';
      case 'ui': return 'bg-green-100 text-green-800';
      case 'mixed': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeText = (type: string) => {
    switch (type) {
      case 'api': return 'API测试';
      case 'ui': return 'UI测试';
      case 'mixed': return '混合测试';
      default: return '未知';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'running': return <div className="w-5 h-5 rounded-full bg-blue-500 animate-pulse" />;
      case 'completed': return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'failed': return <XCircle className="w-5 h-5 text-red-600" />;
      case 'scheduled': return <Clock className="w-5 h-5 text-yellow-600" />;
      default: return <div className="w-5 h-5 rounded-full bg-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'running': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'failed': return 'bg-red-100 text-red-800';
      case 'scheduled': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'running': return '运行中';
      case 'completed': return '已完成';
      case 'failed': return '失败';
      case 'scheduled': return '已调度';
      default: return '未知';
    }
  };

  const formatDuration = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return minutes > 0 ? `${minutes}m ${remainingSeconds}s` : `${remainingSeconds}s`;
  };

  if (!selectedProject) {
    return (
      <div className="p-6 flex items-center justify-center h-full">
        <div className="text-center">
          <Zap className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-600 mb-2">请选择项目</h3>
          <p className="text-gray-500">请先从项目管理中选择一个项目来配置自动化测试</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">自动化测试</h2>
          <p className="text-gray-600 mt-1">配置和管理API与UI自动化测试套件</p>
        </div>
        <div className="flex space-x-3">
          <button className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
            <Play className="w-5 h-5" />
            <span>运行所有套件</span>
          </button>
          <button className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            <Zap className="w-5 h-5" />
            <span>创建测试套件</span>
          </button>
        </div>
      </div>

      <div className="mb-6">
        <nav className="flex space-x-8">
          <button
            onClick={() => setActiveTab('suites')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'suites'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            测试套件
          </button>
          <button
            onClick={() => setActiveTab('scheduler')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'scheduler'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            调度管理
          </button>
          <button
            onClick={() => setActiveTab('config')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'config'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            配置管理
          </button>
        </nav>
      </div>

      {activeTab === 'suites' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {automationSuites.map((suite) => (
            <div key={suite.id} className="bg-white rounded-lg shadow-md border border-gray-200">
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    {getTypeIcon(suite.type)}
                    <div>
                      <h3 className="font-semibold text-gray-800 text-lg">{suite.name}</h3>
                      <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(suite.type)}`}>
                        {getTypeText(suite.type)}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {getStatusIcon(suite.status)}
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(suite.status)}`}>
                      {getStatusText(suite.status)}
                    </span>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-sm text-gray-600">测试用例</p>
                    <p className="text-lg font-semibold text-gray-900">{suite.testCases}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">通过率</p>
                    <p className={`text-lg font-semibold ${
                      suite.passRate >= 95 ? 'text-green-600' : 
                      suite.passRate >= 80 ? 'text-yellow-600' : 'text-red-600'
                    }`}>
                      {suite.passRate}%
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">执行时间</p>
                    <p className="text-lg font-semibold text-gray-900">{formatDuration(suite.duration)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">调度</p>
                    <p className="text-sm font-medium text-gray-900">{suite.schedule}</p>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-gray-600">最后运行: {suite.lastRun}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-300 ${
                        suite.passRate >= 95 ? 'bg-green-500' : 
                        suite.passRate >= 80 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${suite.passRate}%` }}
                    ></div>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <button className="flex-1 flex items-center justify-center space-x-2 bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm">
                    <Play className="w-4 h-4" />
                    <span>立即运行</span>
                  </button>
                  <button className="flex items-center justify-center space-x-2 text-gray-600 hover:text-gray-800 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors text-sm">
                    <Settings className="w-4 h-4" />
                    <span>配置</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'scheduler' && (
        <div className="bg-white rounded-lg shadow-md">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-800">调度任务管理</h3>
            <p className="text-gray-600 mt-1">配置自动化测试的执行计划</p>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center space-x-4">
                  <Calendar className="w-8 h-8 text-blue-600" />
                  <div>
                    <h4 className="font-medium text-gray-900">每日回归测试</h4>
                    <p className="text-sm text-gray-600">每天凌晨2点执行API自动化测试</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">已启用</span>
                  <button className="text-blue-600 hover:text-blue-800 transition-colors">
                    <Settings className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center space-x-4">
                  <Calendar className="w-8 h-8 text-green-600" />
                  <div>
                    <h4 className="font-medium text-gray-900">周度UI测试</h4>
                    <p className="text-sm text-gray-600">每周一早上6点执行UI端到端测试</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">已启用</span>
                  <button className="text-blue-600 hover:text-blue-800 transition-colors">
                    <Settings className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center space-x-4">
                  <Clock className="w-8 h-8 text-yellow-600" />
                  <div>
                    <h4 className="font-medium text-gray-900">冒烟测试</h4>
                    <p className="text-sm text-gray-600">每小时执行核心功能冒烟测试</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-medium">暂停</span>
                  <button className="text-blue-600 hover:text-blue-800 transition-colors">
                    <Settings className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'config' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-md">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-800">API测试配置</h3>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">基础URL</label>
                <input
                  type="text"
                  defaultValue="https://api.ruihui.com"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">超时时间(秒)</label>
                <input
                  type="number"
                  defaultValue="30"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">重试次数</label>
                <input
                  type="number"
                  defaultValue="3"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  defaultChecked
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label className="text-sm font-medium text-gray-700">启用SSL验证</label>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-800">UI测试配置</h3>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">浏览器类型</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option value="chrome">Chrome</option>
                  <option value="firefox">Firefox</option>
                  <option value="safari">Safari</option>
                  <option value="edge">Edge</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">窗口大小</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option value="1920x1080">1920x1080</option>
                  <option value="1366x768">1366x768</option>
                  <option value="1280x720">1280x720</option>
                  <option value="mobile">移动端</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">等待超时(秒)</label>
                <input
                  type="number"
                  defaultValue="10"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  defaultChecked
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label className="text-sm font-medium text-gray-700">无头模式</label>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};