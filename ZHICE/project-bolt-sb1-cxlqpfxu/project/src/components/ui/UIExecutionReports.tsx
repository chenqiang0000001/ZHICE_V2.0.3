import React, { useState } from 'react';
import { BarChart3, TrendingUp, Calendar, Download, Filter, Eye, Play, Clock, CheckCircle, XCircle, AlertTriangle, Monitor } from 'lucide-react';

interface UIExecutionReport {
  id: string;
  name: string;
  type: 'case' | 'suite';
  executionTime: string;
  duration: number;
  totalSteps: number;
  passedSteps: number;
  failedSteps: number;
  skippedSteps: number;
  passRate: number;
  status: 'running' | 'completed' | 'failed';
  environment: string;
  browser: string;
  screenshots: number;
}

interface UIExecutionReportsProps {
  selectedProject: string | null;
}

export const UIExecutionReports: React.FC<UIExecutionReportsProps> = ({ selectedProject }) => {
  const [reports] = useState<UIExecutionReport[]>([
    {
      id: '1',
      name: '用户登录流程测试',
      type: 'case',
      executionTime: '2025-01-20 10:30:15',
      duration: 45,
      totalSteps: 8,
      passedSteps: 7,
      failedSteps: 1,
      skippedSteps: 0,
      passRate: 87.5,
      status: 'completed',
      environment: '测试环境',
      browser: 'Chrome 120',
      screenshots: 8
    },
    {
      id: '2',
      name: '商品购买完整流程',
      type: 'suite',
      executionTime: '2025-01-20 09:15:30',
      duration: 180,
      totalSteps: 25,
      passedSteps: 23,
      failedSteps: 2,
      skippedSteps: 0,
      passRate: 92.0,
      status: 'completed',
      environment: '预发环境',
      browser: 'Firefox 121',
      screenshots: 25
    },
    {
      id: '3',
      name: '用户注册功能测试',
      type: 'case',
      executionTime: '2025-01-20 08:45:20',
      duration: 60,
      totalSteps: 12,
      passedSteps: 8,
      failedSteps: 4,
      skippedSteps: 0,
      passRate: 66.7,
      status: 'failed',
      environment: '测试环境',
      browser: 'Safari 17',
      screenshots: 12
    },
    {
      id: '4',
      name: '商品搜索功能测试',
      type: 'case',
      executionTime: '2025-01-20 11:00:00',
      duration: 0,
      totalSteps: 6,
      passedSteps: 0,
      failedSteps: 0,
      skippedSteps: 0,
      passRate: 0,
      status: 'running',
      environment: '测试环境',
      browser: 'Chrome 120',
      screenshots: 0
    }
  ]);

  const [selectedTimeRange, setSelectedTimeRange] = useState('7d');
  const [filterType, setFilterType] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'case': return 'bg-blue-100 text-blue-800';
      case 'suite': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeText = (type: string) => {
    switch (type) {
      case 'case': return '用例测试';
      case 'suite': return '套件测试';
      default: return '未知';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'running': return <div className="w-5 h-5 rounded-full bg-blue-500 animate-pulse" />;
      case 'completed': return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'failed': return <XCircle className="w-5 h-5 text-red-600" />;
      default: return <AlertTriangle className="w-5 h-5 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'running': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'failed': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'running': return '运行中';
      case 'completed': return '已完成';
      case 'failed': return '失败';
      default: return '未知';
    }
  };

  const formatDuration = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return minutes > 0 ? `${minutes}m ${remainingSeconds}s` : `${remainingSeconds}s`;
  };

  const filteredReports = reports.filter(report => {
    const matchesType = filterType === 'all' || report.type === filterType;
    const matchesStatus = filterStatus === 'all' || report.status === filterStatus;
    return matchesType && matchesStatus;
  });

  const totalSteps = filteredReports.reduce((sum, report) => sum + report.totalSteps, 0);
  const totalPassed = filteredReports.reduce((sum, report) => sum + report.passedSteps, 0);
  const totalFailed = filteredReports.reduce((sum, report) => sum + report.failedSteps, 0);
  const overallPassRate = totalSteps > 0 ? ((totalPassed / totalSteps) * 100).toFixed(1) : '0';

  if (!selectedProject) {
    return (
      <div className="p-6 flex items-center justify-center h-full">
        <div className="text-center">
          <Monitor className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-600 mb-2">请选择项目</h3>
          <p className="text-gray-500">请先从项目管理中选择一个项目来查看UI执行报告</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">UI执行与报告</h2>
          <p className="text-gray-600 mt-1">查看UI测试执行结果和详细报告</p>
        </div>
        <div className="flex space-x-3">
          <select 
            value={selectedTimeRange} 
            onChange={(e) => setSelectedTimeRange(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="7d">最近7天</option>
            <option value="30d">最近30天</option>
            <option value="90d">最近90天</option>
            <option value="custom">自定义</option>
          </select>
          <button className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            <Download className="w-5 h-5" />
            <span>导出报告</span>
          </button>
        </div>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">总通过率</p>
              <p className="text-3xl font-bold text-green-600">{overallPassRate}%</p>
              <p className="text-sm text-gray-500 mt-1">较上周 +1.8%</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">平均执行时间</p>
              <p className="text-3xl font-bold text-blue-600">1.8分钟</p>
              <p className="text-sm text-gray-500 mt-1">较上周 -0.2分钟</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">总执行次数</p>
              <p className="text-3xl font-bold text-purple-600">{filteredReports.length}</p>
              <p className="text-sm text-gray-500 mt-1">今日执行</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Play className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">失败步骤数</p>
              <p className="text-3xl font-bold text-red-600">{totalFailed}</p>
              <p className="text-sm text-gray-500 mt-1">需要关注</p>
            </div>
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <XCircle className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </div>
      </div>

      {/* 执行报告列表 */}
      <div className="bg-white rounded-lg shadow-md">
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-800">UI执行报告历史</h3>
            <div className="flex items-center space-x-4">
              <select 
                value={filterType} 
                onChange={(e) => setFilterType(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">所有类型</option>
                <option value="case">用例测试</option>
                <option value="suite">套件测试</option>
              </select>
              <select 
                value={filterStatus} 
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">所有状态</option>
                <option value="completed">已完成</option>
                <option value="failed">失败</option>
                <option value="running">运行中</option>
              </select>
              <button className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors">
                <Filter className="w-4 h-4" />
                <span>筛选</span>
              </button>
            </div>
          </div>
        </div>

        <div className="divide-y divide-gray-200">
          {filteredReports.map((report) => (
            <div key={report.id} className="p-6 hover:bg-gray-50 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  {getStatusIcon(report.status)}
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h4 className="font-medium text-gray-900">{report.name}</h4>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(report.type)}`}>
                        {getTypeText(report.type)}
                      </span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(report.status)}`}>
                        {getStatusText(report.status)}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-6 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500">执行时间:</span>
                        <span className="ml-1 font-medium">{report.executionTime}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">耗时:</span>
                        <span className="ml-1 font-medium">
                          {report.status === 'running' ? '运行中...' : formatDuration(report.duration)}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500">总步骤:</span>
                        <span className="ml-1 font-medium">{report.totalSteps}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">通过率:</span>
                        <span className={`ml-1 font-medium ${
                          report.passRate >= 95 ? 'text-green-600' : 
                          report.passRate >= 80 ? 'text-yellow-600' : 'text-red-600'
                        }`}>
                          {report.status === 'running' ? '-' : `${report.passRate}%`}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500">浏览器:</span>
                        <span className="ml-1 font-medium">{report.browser}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">截图:</span>
                        <span className="ml-1 font-medium">{report.screenshots}张</span>
                      </div>
                    </div>
                    {report.status !== 'running' && (
                      <div className="mt-3">
                        <div className="flex items-center space-x-4 text-sm">
                          <span className="text-green-600">通过: {report.passedSteps}</span>
                          <span className="text-red-600">失败: {report.failedSteps}</span>
                          {report.skippedSteps > 0 && (
                            <span className="text-yellow-600">跳过: {report.skippedSteps}</span>
                          )}
                          <span className="text-gray-600">环境: {report.environment}</span>
                        </div>
                        <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${
                              report.passRate >= 95 ? 'bg-green-500' : 
                              report.passRate >= 80 ? 'bg-yellow-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${report.passRate}%` }}
                          ></div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button className="flex items-center space-x-2 bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm">
                    <Eye className="w-4 h-4" />
                    <span>查看详情</span>
                  </button>
                  <button className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors text-sm">
                    <Download className="w-4 h-4" />
                    <span>下载</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};