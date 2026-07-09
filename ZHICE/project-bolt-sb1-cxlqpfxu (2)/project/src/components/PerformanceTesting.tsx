import React, { useState } from 'react';
import { Activity, Play, TrendingUp, Users, Clock, Zap, AlertTriangle, CheckCircle, Settings, BarChart3 } from 'lucide-react';

interface PerformanceTest {
  id: string;
  name: string;
  type: 'load' | 'stress' | 'spike' | 'volume';
  status: 'running' | 'completed' | 'failed' | 'scheduled';
  virtualUsers: number;
  duration: number;
  rampUp: number;
  avgResponseTime: number;
  throughput: number;
  errorRate: number;
  lastRun: string;
}

interface PerformanceMetric {
  name: string;
  value: number;
  unit: string;
  status: 'good' | 'warning' | 'critical';
  trend: 'up' | 'down' | 'stable';
}

interface PerformanceTestingProps {
  selectedProject: string | null;
}

export const PerformanceTesting: React.FC<PerformanceTestingProps> = ({ selectedProject }) => {
  const [performanceTests] = useState<PerformanceTest[]>([
    {
      id: '1',
      name: '登录接口负载测试',
      type: 'load',
      status: 'completed',
      virtualUsers: 100,
      duration: 300,
      rampUp: 60,
      avgResponseTime: 245,
      throughput: 85.6,
      errorRate: 0.2,
      lastRun: '2025-01-20 10:30'
    },
    {
      id: '2',
      name: '商品查询压力测试',
      type: 'stress',
      status: 'running',
      virtualUsers: 500,
      duration: 600,
      rampUp: 120,
      avgResponseTime: 1200,
      throughput: 156.8,
      errorRate: 2.1,
      lastRun: '2025-01-20 11:00'
    },
    {
      id: '3',
      name: '订单创建峰值测试',
      type: 'spike',
      status: 'failed',
      virtualUsers: 1000,
      duration: 180,
      rampUp: 30,
      avgResponseTime: 3500,
      throughput: 45.2,
      errorRate: 15.6,
      lastRun: '2025-01-20 09:15'
    },
    {
      id: '4',
      name: '数据库容量测试',
      type: 'volume',
      status: 'scheduled',
      virtualUsers: 200,
      duration: 1800,
      rampUp: 300,
      avgResponseTime: 0,
      throughput: 0,
      errorRate: 0,
      lastRun: '2025-01-19 22:00'
    }
  ]);

  const [metrics] = useState<PerformanceMetric[]>([
    { name: '平均响应时间', value: 245, unit: 'ms', status: 'good', trend: 'down' },
    { name: '吞吐量', value: 85.6, unit: 'req/s', status: 'good', trend: 'up' },
    { name: '错误率', value: 0.2, unit: '%', status: 'good', trend: 'stable' },
    { name: 'CPU使用率', value: 65, unit: '%', status: 'warning', trend: 'up' },
    { name: '内存使用率', value: 78, unit: '%', status: 'warning', trend: 'up' },
    { name: '并发用户数', value: 100, unit: '个', status: 'good', trend: 'stable' }
  ]);

  const [activeTab, setActiveTab] = useState<'tests' | 'metrics' | 'reports'>('tests');

  const getTestTypeColor = (type: string) => {
    switch (type) {
      case 'load': return 'bg-blue-100 text-blue-800';
      case 'stress': return 'bg-red-100 text-red-800';
      case 'spike': return 'bg-yellow-100 text-yellow-800';
      case 'volume': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTestTypeText = (type: string) => {
    switch (type) {
      case 'load': return '负载测试';
      case 'stress': return '压力测试';
      case 'spike': return '峰值测试';
      case 'volume': return '容量测试';
      default: return '未知';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'running': return <div className="w-5 h-5 rounded-full bg-blue-500 animate-pulse" />;
      case 'completed': return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'failed': return <AlertTriangle className="w-5 h-5 text-red-600" />;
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

  const getMetricStatusColor = (status: string) => {
    switch (status) {
      case 'good': return 'text-green-600';
      case 'warning': return 'text-yellow-600';
      case 'critical': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="w-4 h-4 text-green-600" />;
      case 'down': return <TrendingUp className="w-4 h-4 text-red-600 transform rotate-180" />;
      case 'stable': return <div className="w-4 h-4 bg-gray-400 rounded-full" />;
      default: return null;
    }
  };

  const formatDuration = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    return minutes > 0 ? `${minutes}分钟` : `${seconds}秒`;
  };

  if (!selectedProject) {
    return (
      <div className="p-6 flex items-center justify-center h-full">
        <div className="text-center">
          <Activity className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-600 mb-2">请选择项目</h3>
          <p className="text-gray-500">请先从项目管理中选择一个项目来配置性能测试</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">性能测试</h2>
          <p className="text-gray-600 mt-1">负载、压力、峰值和容量测试管理</p>
        </div>
        <div className="flex space-x-3">
          <button className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
            <Play className="w-5 h-5" />
            <span>运行测试</span>
          </button>
          <button className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            <Activity className="w-5 h-5" />
            <span>创建测试</span>
          </button>
        </div>
      </div>

      <div className="mb-6">
        <nav className="flex space-x-8">
          <button
            onClick={() => setActiveTab('tests')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'tests'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            性能测试
          </button>
          <button
            onClick={() => setActiveTab('metrics')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'metrics'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            实时监控
          </button>
          <button
            onClick={() => setActiveTab('reports')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'reports'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            性能报告
          </button>
        </nav>
      </div>

      {activeTab === 'tests' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {performanceTests.map((test) => (
              <div key={test.id} className="bg-white rounded-lg shadow-md border border-gray-200">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-semibold text-gray-800 text-lg mb-2">{test.name}</h3>
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTestTypeColor(test.type)}`}>
                          {getTestTypeText(test.type)}
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(test.status)}`}>
                          {getStatusText(test.status)}
                        </span>
                      </div>
                    </div>
                    {getStatusIcon(test.status)}
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <div className="flex items-center space-x-2 mb-1">
                        <Users className="w-4 h-4 text-gray-500" />
                        <span className="text-sm text-gray-600">虚拟用户</span>
                      </div>
                      <p className="text-lg font-semibold text-gray-900">{test.virtualUsers}</p>
                    </div>
                    <div>
                      <div className="flex items-center space-x-2 mb-1">
                        <Clock className="w-4 h-4 text-gray-500" />
                        <span className="text-sm text-gray-600">持续时间</span>
                      </div>
                      <p className="text-lg font-semibold text-gray-900">{formatDuration(test.duration)}</p>
                    </div>
                    <div>
                      <div className="flex items-center space-x-2 mb-1">
                        <Zap className="w-4 h-4 text-gray-500" />
                        <span className="text-sm text-gray-600">响应时间</span>
                      </div>
                      <p className={`text-lg font-semibold ${
                        test.avgResponseTime > 0 ? (test.avgResponseTime < 500 ? 'text-green-600' : 
                        test.avgResponseTime < 2000 ? 'text-yellow-600' : 'text-red-600') : 'text-gray-900'
                      }`}>
                        {test.avgResponseTime > 0 ? `${test.avgResponseTime}ms` : '-'}
                      </p>
                    </div>
                    <div>
                      <div className="flex items-center space-x-2 mb-1">
                        <AlertTriangle className="w-4 h-4 text-gray-500" />
                        <span className="text-sm text-gray-600">错误率</span>
                      </div>
                      <p className={`text-lg font-semibold ${
                        test.errorRate > 0 ? (test.errorRate < 1 ? 'text-green-600' : 
                        test.errorRate < 5 ? 'text-yellow-600' : 'text-red-600') : 'text-gray-900'
                      }`}>
                        {test.errorRate > 0 ? `${test.errorRate}%` : '-'}
                      </p>
                    </div>
                  </div>

                  <div className="mb-4">
                    <p className="text-sm text-gray-600 mb-2">最后运行: {test.lastRun}</p>
                    {test.status === 'running' && (
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-blue-500 h-2 rounded-full animate-pulse" style={{ width: '45%' }}></div>
                      </div>
                    )}
                  </div>

                  <div className="flex space-x-2">
                    <button className="flex-1 flex items-center justify-center space-x-2 bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm">
                      <Play className="w-4 h-4" />
                      <span>运行测试</span>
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
        </div>
      )}

      {activeTab === 'metrics' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {metrics.map((metric, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-medium text-gray-600">{metric.name}</h3>
                  {getTrendIcon(metric.trend)}
                </div>
                <div className="flex items-baseline space-x-2">
                  <p className={`text-2xl font-bold ${getMetricStatusColor(metric.status)}`}>
                    {metric.value}
                  </p>
                  <span className="text-sm text-gray-500">{metric.unit}</span>
                </div>
                <div className="mt-2">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${
                        metric.status === 'good' ? 'bg-green-500' : 
                        metric.status === 'warning' ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${Math.min(metric.value, 100)}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-lg shadow-md">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-800">实时性能图表</h3>
            </div>
            <div className="p-6">
              <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                <div className="text-center">
                  <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-500">性能监控图表将在此显示</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'reports' && (
        <div className="bg-white rounded-lg shadow-md">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-800">性能测试报告</h3>
            <p className="text-gray-600 mt-1">详细的性能测试结果和分析</p>
          </div>
          <div className="p-6">
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-green-600">85%</p>
                  <p className="text-sm text-gray-600">测试通过率</p>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <Activity className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-blue-600">245ms</p>
                  <p className="text-sm text-gray-600">平均响应时间</p>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <Users className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-purple-600">500</p>
                  <p className="text-sm text-gray-600">最大并发用户</p>
                </div>
              </div>

              <div className="border border-gray-200 rounded-lg p-4">
                <h4 className="font-medium text-gray-900 mb-3">测试结果摘要</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">总测试时间:</span>
                    <span className="font-medium">2小时15分钟</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">总请求数:</span>
                    <span className="font-medium">125,430</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">成功请求:</span>
                    <span className="font-medium text-green-600">123,180</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">失败请求:</span>
                    <span className="font-medium text-red-600">2,250</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">平均吞吐量:</span>
                    <span className="font-medium">85.6 req/s</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};