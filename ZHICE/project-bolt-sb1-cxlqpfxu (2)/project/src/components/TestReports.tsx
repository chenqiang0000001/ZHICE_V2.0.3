import React, { useState } from 'react';
import { BarChart3, TrendingUp, Calendar, Download, Filter, Eye } from 'lucide-react';

interface TestReport {
  id: string;
  name: string;
  date: string;
  totalTests: number;
  passedTests: number;
  failedTests: number;
  passRate: number;
  duration: number;
  environment: string;
}

interface TestReportsProps {
  selectedProject: string | null;
}

export const TestReports: React.FC<TestReportsProps> = ({ selectedProject }) => {
  const [reports] = useState<TestReport[]>([
    {
      id: '1',
      name: '电商平台API测试报告',
      date: '2025-01-20',
      totalTests: 156,
      passedTests: 147,
      failedTests: 9,
      passRate: 94.2,
      duration: 245,
      environment: '测试环境'
    },
    {
      id: '2',
      name: '用户认证系统测试报告',
      date: '2025-01-19',
      totalTests: 89,
      passedTests: 88,
      failedTests: 1,
      passRate: 98.9,
      duration: 120,
      environment: '预发环境'
    },
    {
      id: '3',
      name: '支付系统集成测试报告',
      date: '2025-01-18',
      totalTests: 67,
      passedTests: 64,
      failedTests: 3,
      passRate: 95.5,
      duration: 180,
      environment: '生产环境'
    }
  ]);

  const [selectedTimeRange, setSelectedTimeRange] = useState('7d');

  const formatDuration = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}m ${remainingSeconds}s`;
  };

  if (!selectedProject) {
    return (
      <div className="p-6 flex items-center justify-center h-full">
        <div className="text-center">
          <BarChart3 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-600 mb-2">请选择项目</h3>
          <p className="text-gray-500">请先从项目管理中选择一个项目来查看测试报告</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">测试报告</h2>
          <p className="text-gray-600 mt-1">查看和分析测试执行结果</p>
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

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">总通过率</p>
              <p className="text-3xl font-bold text-green-600">96.2%</p>
              <p className="text-sm text-gray-500 mt-1">较上周 +2.1%</p>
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
              <p className="text-3xl font-bold text-blue-600">3.2分钟</p>
              <p className="text-sm text-gray-500 mt-1">较上周 -0.5分钟</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Calendar className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">总用例数</p>
              <p className="text-3xl font-bold text-purple-600">312</p>
              <p className="text-sm text-gray-500 mt-1">较上周 +15</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md">
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-800">测试报告历史</h3>
            <button className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors">
              <Filter className="w-4 h-4" />
              <span>筛选</span>
            </button>
          </div>
        </div>

        <div className="divide-y divide-gray-200">
          {reports.map((report) => (
            <div key={report.id} className="p-6 hover:bg-gray-50 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900 mb-2">{report.name}</h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">执行日期</p>
                      <p className="font-medium">{report.date}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">总用例数</p>
                      <p className="font-medium">{report.totalTests}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">通过率</p>
                      <p className={`font-medium ${report.passRate >= 95 ? 'text-green-600' : report.passRate >= 80 ? 'text-yellow-600' : 'text-red-600'}`}>
                        {report.passRate}%
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">执行时间</p>
                      <p className="font-medium">{formatDuration(report.duration)}</p>
                    </div>
                  </div>
                  <div className="mt-4">
                    <div className="flex items-center space-x-4 text-sm">
                      <span className="text-green-600">通过: {report.passedTests}</span>
                      <span className="text-red-600">失败: {report.failedTests}</span>
                      <span className="text-gray-600">环境: {report.environment}</span>
                    </div>
                    <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${report.passRate >= 95 ? 'bg-green-500' : report.passRate >= 80 ? 'bg-yellow-500' : 'bg-red-500'}`}
                        style={{ width: `${report.passRate}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2 ml-4">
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