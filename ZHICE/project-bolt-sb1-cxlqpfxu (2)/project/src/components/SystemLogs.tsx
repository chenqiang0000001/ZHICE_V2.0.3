import React, { useState } from 'react';
import { FileSearch, Download, Filter, RefreshCw, AlertTriangle, CheckCircle, Info, XCircle, Calendar, Clock } from 'lucide-react';

interface LogEntry {
  id: string;
  timestamp: string;
  level: 'info' | 'warning' | 'error' | 'success';
  module: string;
  message: string;
  details?: string;
  user?: string;
  project?: string;
}

interface SystemLogsProps {
  selectedProject: string | null;
}

export const SystemLogs: React.FC<SystemLogsProps> = ({ selectedProject }) => {
  const [logs] = useState<LogEntry[]>([
    {
      id: '1',
      timestamp: '2025-01-20 10:35:22',
      level: 'success',
      module: '测试执行',
      message: 'API测试套件执行完成',
      details: '共执行156个用例，通过147个，失败9个',
      user: '张三',
      project: '电商平台API测试'
    },
    {
      id: '2',
      timestamp: '2025-01-20 10:30:15',
      level: 'info',
      module: '用例管理',
      message: '用户导入测试用例',
      details: '成功导入45个API测试用例',
      user: '李四',
      project: '电商平台API测试'
    },
    {
      id: '3',
      timestamp: '2025-01-20 10:25:08',
      level: 'warning',
      module: '定时任务',
      message: '定时任务执行延迟',
      details: '由于系统负载过高，任务延迟5分钟执行',
      user: 'system',
      project: '用户认证系统'
    },
    {
      id: '4',
      timestamp: '2025-01-20 10:20:33',
      level: 'error',
      module: '测试执行',
      message: '测试用例执行失败',
      details: '商品列表查询接口返回500错误，连接超时',
      user: '王五',
      project: '电商平台API测试'
    },
    {
      id: '5',
      timestamp: '2025-01-20 10:15:45',
      level: 'info',
      module: '用户管理',
      message: '用户登录',
      details: '用户张三成功登录系统',
      user: '张三',
      project: null
    },
    {
      id: '6',
      timestamp: '2025-01-20 10:10:12',
      level: 'success',
      module: 'AI助手',
      message: 'AI用例生成完成',
      details: '基于接口文档自动生成23个测试用例',
      user: '李四',
      project: '支付系统集成'
    },
    {
      id: '7',
      timestamp: '2025-01-20 10:05:28',
      level: 'warning',
      module: '系统监控',
      message: '内存使用率过高',
      details: '当前内存使用率达到85%，建议优化',
      user: 'system',
      project: null
    },
    {
      id: '8',
      timestamp: '2025-01-20 10:00:00',
      level: 'info',
      module: '定时任务',
      message: '定时任务开始执行',
      details: 'API回归测试定时任务开始执行',
      user: 'system',
      project: '电商平台API测试'
    }
  ]);

  const [filterLevel, setFilterLevel] = useState<string>('all');
  const [filterModule, setFilterModule] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTimeRange, setSelectedTimeRange] = useState('today');

  const getLevelIcon = (level: string) => {
    switch (level) {
      case 'success': return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'warning': return <AlertTriangle className="w-5 h-5 text-yellow-600" />;
      case 'error': return <XCircle className="w-5 h-5 text-red-600" />;
      case 'info': return <Info className="w-5 h-5 text-blue-600" />;
      default: return <Info className="w-5 h-5 text-gray-600" />;
    }
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'success': return 'bg-green-100 text-green-800 border-green-200';
      case 'warning': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'error': return 'bg-red-100 text-red-800 border-red-200';
      case 'info': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getLevelText = (level: string) => {
    switch (level) {
      case 'success': return '成功';
      case 'warning': return '警告';
      case 'error': return '错误';
      case 'info': return '信息';
      default: return '未知';
    }
  };

  const getModuleColor = (module: string) => {
    switch (module) {
      case '测试执行': return 'bg-purple-100 text-purple-800';
      case '用例管理': return 'bg-green-100 text-green-800';
      case '定时任务': return 'bg-cyan-100 text-cyan-800';
      case '用户管理': return 'bg-indigo-100 text-indigo-800';
      case 'AI助手': return 'bg-pink-100 text-pink-800';
      case '系统监控': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredLogs = logs.filter(log => {
    const matchesLevel = filterLevel === 'all' || log.level === filterLevel;
    const matchesModule = filterModule === 'all' || log.module === filterModule;
    const matchesSearch = log.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (log.details && log.details.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesProject = !selectedProject || log.project === selectedProject;
    return matchesLevel && matchesModule && matchesSearch && matchesProject;
  });

  const modules = Array.from(new Set(logs.map(log => log.module)));

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">日志管理</h2>
          <p className="text-gray-600 mt-1">系统运行日志和操作记录</p>
        </div>
        <div className="flex space-x-3">
          <button className="flex items-center space-x-2 bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors">
            <RefreshCw className="w-5 h-5" />
            <span>刷新</span>
          </button>
          <button className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            <Download className="w-5 h-5" />
            <span>导出日志</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">总日志数</p>
              <p className="text-3xl font-bold text-gray-900">{logs.length}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <FileSearch className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">错误日志</p>
              <p className="text-3xl font-bold text-red-600">{logs.filter(l => l.level === 'error').length}</p>
            </div>
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <XCircle className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">警告日志</p>
              <p className="text-3xl font-bold text-yellow-600">{logs.filter(l => l.level === 'warning').length}</p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">成功日志</p>
              <p className="text-3xl font-bold text-green-600">{logs.filter(l => l.level === 'success').length}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md">
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-800">日志记录</h3>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="搜索日志..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-3 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64"
                />
              </div>
              <select 
                value={selectedTimeRange} 
                onChange={(e) => setSelectedTimeRange(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="today">今天</option>
                <option value="week">本周</option>
                <option value="month">本月</option>
                <option value="all">全部</option>
              </select>
              <select 
                value={filterLevel} 
                onChange={(e) => setFilterLevel(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">所有级别</option>
                <option value="error">错误</option>
                <option value="warning">警告</option>
                <option value="success">成功</option>
                <option value="info">信息</option>
              </select>
              <select 
                value={filterModule} 
                onChange={(e) => setFilterModule(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">所有模块</option>
                {modules.map(module => (
                  <option key={module} value={module}>{module}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="divide-y divide-gray-200 max-h-96 overflow-y-auto">
          {filteredLogs.map((log) => (
            <div key={log.id} className="p-4 hover:bg-gray-50 transition-colors">
              <div className="flex items-start space-x-4">
                {getLevelIcon(log.level)}
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getLevelColor(log.level)}`}>
                      {getLevelText(log.level)}
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getModuleColor(log.module)}`}>
                      {log.module}
                    </span>
                    <div className="flex items-center space-x-1 text-xs text-gray-500">
                      <Clock className="w-3 h-3" />
                      <span>{log.timestamp}</span>
                    </div>
                  </div>
                  <h4 className="font-medium text-gray-900 mb-1">{log.message}</h4>
                  {log.details && (
                    <p className="text-sm text-gray-600 mb-2">{log.details}</p>
                  )}
                  <div className="flex items-center space-x-4 text-xs text-gray-500">
                    {log.user && (
                      <span>操作用户: {log.user}</span>
                    )}
                    {log.project && (
                      <span>项目: {log.project}</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredLogs.length === 0 && (
          <div className="p-8 text-center">
            <FileSearch className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-600 mb-2">暂无日志记录</h3>
            <p className="text-gray-500">当前筛选条件下没有找到相关日志</p>
          </div>
        )}
      </div>
    </div>
  );
};