import React, { useState } from 'react';
import { Clock, Play, Pause, Edit, Trash2, Plus, Calendar, Settings, CheckCircle, XCircle, AlertTriangle } from 'lucide-react';

interface ScheduledTask {
  id: string;
  name: string;
  type: 'api' | 'ui' | 'performance';
  project: string;
  schedule: string;
  status: 'active' | 'paused' | 'error';
  lastRun: string;
  nextRun: string;
  successRate: number;
  description: string;
}

interface ScheduledTasksProps {
  selectedProject: string | null;
}

export const ScheduledTasks: React.FC<ScheduledTasksProps> = ({ selectedProject }) => {
  const [tasks] = useState<ScheduledTask[]>([
    {
      id: '1',
      name: 'API回归测试',
      type: 'api',
      project: '电商平台API测试',
      schedule: '每日 02:00',
      status: 'active',
      lastRun: '2025-01-20 02:00',
      nextRun: '2025-01-21 02:00',
      successRate: 94.2,
      description: '每日凌晨执行核心API接口回归测试'
    },
    {
      id: '2',
      name: 'UI端到端测试',
      type: 'ui',
      project: '电商平台API测试',
      schedule: '每周一 06:00',
      status: 'active',
      lastRun: '2025-01-20 06:00',
      nextRun: '2025-01-27 06:00',
      successRate: 88.9,
      description: '每周执行完整的用户界面端到端测试'
    },
    {
      id: '3',
      name: '性能监控测试',
      type: 'performance',
      project: '支付系统集成',
      schedule: '每小时执行',
      status: 'paused',
      lastRun: '2025-01-20 10:00',
      nextRun: '-',
      successRate: 76.5,
      description: '持续监控系统性能指标'
    },
    {
      id: '4',
      name: '冒烟测试',
      type: 'api',
      project: '用户认证系统',
      schedule: '每30分钟',
      status: 'error',
      lastRun: '2025-01-20 10:30',
      nextRun: '2025-01-20 11:00',
      successRate: 100,
      description: '核心功能快速验证测试'
    }
  ]);

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterType, setFilterType] = useState<string>('all');

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'api': return 'bg-blue-100 text-blue-800';
      case 'ui': return 'bg-green-100 text-green-800';
      case 'performance': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeText = (type: string) => {
    switch (type) {
      case 'api': return 'API测试';
      case 'ui': return 'UI测试';
      case 'performance': return '性能测试';
      default: return '未知';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'paused': return <Pause className="w-5 h-5 text-yellow-600" />;
      case 'error': return <XCircle className="w-5 h-5 text-red-600" />;
      default: return <AlertTriangle className="w-5 h-5 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'paused': return 'bg-yellow-100 text-yellow-800';
      case 'error': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active': return '运行中';
      case 'paused': return '已暂停';
      case 'error': return '错误';
      default: return '未知';
    }
  };

  const filteredTasks = tasks.filter(task => {
    const matchesStatus = filterStatus === 'all' || task.status === filterStatus;
    const matchesType = filterType === 'all' || task.type === filterType;
    const matchesProject = !selectedProject || task.project === selectedProject;
    return matchesStatus && matchesType && matchesProject;
  });

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">定时任务</h2>
          <p className="text-gray-600 mt-1">管理和监控自动化测试任务调度</p>
        </div>
        <div className="flex space-x-3">
          <button 
            onClick={() => setShowCreateModal(true)}
            className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-5 h-5" />
            <span>创建任务</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">总任务数</p>
              <p className="text-3xl font-bold text-gray-900">{tasks.length}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">运行中</p>
              <p className="text-3xl font-bold text-green-600">{tasks.filter(t => t.status === 'active').length}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Play className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">已暂停</p>
              <p className="text-3xl font-bold text-yellow-600">{tasks.filter(t => t.status === 'paused').length}</p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Pause className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">异常</p>
              <p className="text-3xl font-bold text-red-600">{tasks.filter(t => t.status === 'error').length}</p>
            </div>
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md">
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-800">任务列表</h3>
            <div className="flex items-center space-x-4">
              <select 
                value={filterStatus} 
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">所有状态</option>
                <option value="active">运行中</option>
                <option value="paused">已暂停</option>
                <option value="error">异常</option>
              </select>
              <select 
                value={filterType} 
                onChange={(e) => setFilterType(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">所有类型</option>
                <option value="api">API测试</option>
                <option value="ui">UI测试</option>
                <option value="performance">性能测试</option>
              </select>
            </div>
          </div>
        </div>

        <div className="divide-y divide-gray-200">
          {filteredTasks.map((task) => (
            <div key={task.id} className="p-6 hover:bg-gray-50 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  {getStatusIcon(task.status)}
                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <h4 className="font-medium text-gray-900">{task.name}</h4>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(task.type)}`}>
                        {getTypeText(task.type)}
                      </span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(task.status)}`}>
                        {getStatusText(task.status)}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{task.description}</p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500">项目:</span>
                        <span className="ml-1 font-medium">{task.project}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">调度:</span>
                        <span className="ml-1 font-medium">{task.schedule}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">成功率:</span>
                        <span className={`ml-1 font-medium ${
                          task.successRate >= 95 ? 'text-green-600' : 
                          task.successRate >= 80 ? 'text-yellow-600' : 'text-red-600'
                        }`}>
                          {task.successRate}%
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500">下次执行:</span>
                        <span className="ml-1 font-medium">{task.nextRun}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {task.status === 'active' ? (
                    <button className="flex items-center space-x-1 bg-yellow-600 text-white px-3 py-2 rounded-lg hover:bg-yellow-700 transition-colors text-sm">
                      <Pause className="w-4 h-4" />
                      <span>暂停</span>
                    </button>
                  ) : (
                    <button className="flex items-center space-x-1 bg-green-600 text-white px-3 py-2 rounded-lg hover:bg-green-700 transition-colors text-sm">
                      <Play className="w-4 h-4" />
                      <span>启用</span>
                    </button>
                  )}
                  <button className="flex items-center space-x-1 text-gray-600 hover:text-gray-800 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors text-sm">
                    <Edit className="w-4 h-4" />
                    <span>编辑</span>
                  </button>
                  <button className="flex items-center space-x-1 text-red-600 hover:text-red-800 px-3 py-2 rounded-lg hover:bg-red-50 transition-colors text-sm">
                    <Trash2 className="w-4 h-4" />
                    <span>删除</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl">
            <h3 className="text-lg font-semibold mb-4">创建定时任务</h3>
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">任务名称</label>
                  <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">测试类型</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option value="api">API测试</option>
                    <option value="ui">UI测试</option>
                    <option value="performance">性能测试</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">任务描述</label>
                <textarea className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent" rows={3}></textarea>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">调度周期</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option value="daily">每日</option>
                    <option value="weekly">每周</option>
                    <option value="hourly">每小时</option>
                    <option value="custom">自定义</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">执行时间</label>
                  <input type="time" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                </div>
              </div>
              <div className="flex justify-end space-x-3">
                <button 
                  type="button" 
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
                >
                  取消
                </button>
                <button 
                  type="submit" 
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                >
                  创建任务
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};