import React, { useState } from 'react';
import { Play, Pause, Square, RotateCcw, Clock, CheckCircle, XCircle, AlertCircle } from 'lucide-react';

interface ExecutionResult {
  id: string;
  testCase: string;
  status: 'running' | 'passed' | 'failed' | 'skipped';
  duration: number;
  startTime: string;
  message?: string;
}

interface TestExecutionProps {
  selectedProject: string | null;
}

export const TestExecution: React.FC<TestExecutionProps> = ({ selectedProject }) => {
  const [isRunning, setIsRunning] = useState(false);
  const [executionResults] = useState<ExecutionResult[]>([
    {
      id: '1',
      testCase: '用户登录接口测试',
      status: 'passed',
      duration: 1.2,
      startTime: '2025-01-20 10:30:15',
      message: '测试通过，所有断言成功'
    },
    {
      id: '2',
      testCase: '获取用户信息',
      status: 'passed',
      duration: 0.8,
      startTime: '2025-01-20 10:30:16',
      message: '测试通过，返回数据正确'
    },
    {
      id: '3',
      testCase: '商品列表查询',
      status: 'failed',
      duration: 2.1,
      startTime: '2025-01-20 10:30:17',
      message: '断言失败：期望状态码200，实际返回500'
    },
    {
      id: '4',
      testCase: '订单创建',
      status: 'running',
      duration: 0,
      startTime: '2025-01-20 10:30:19',
      message: '正在执行中...'
    }
  ]);

  const [currentExecution, setCurrentExecution] = useState({
    total: 4,
    completed: 2,
    passed: 2,
    failed: 1,
    running: 1
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'running': return <div className="w-5 h-5 rounded-full bg-blue-500 animate-pulse" />;
      case 'passed': return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'failed': return <XCircle className="w-5 h-5 text-red-600" />;
      case 'skipped': return <AlertCircle className="w-5 h-5 text-yellow-600" />;
      default: return <div className="w-5 h-5 rounded-full bg-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'running': return 'bg-blue-100 text-blue-800';
      case 'passed': return 'bg-green-100 text-green-800';
      case 'failed': return 'bg-red-100 text-red-800';
      case 'skipped': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'running': return '运行中';
      case 'passed': return '通过';
      case 'failed': return '失败';
      case 'skipped': return '跳过';
      default: return '未知';
    }
  };

  if (!selectedProject) {
    return (
      <div className="p-6 flex items-center justify-center h-full">
        <div className="text-center">
          <Play className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-600 mb-2">请选择项目</h3>
          <p className="text-gray-500">请先从项目管理中选择一个项目来执行测试</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">测试执行监控</h2>
          <p className="text-gray-600 mt-1">实时监控测试执行状态和结果</p>
        </div>
        <div className="flex space-x-3">
          <button 
            onClick={() => setIsRunning(!isRunning)}
            className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
          >
            {isRunning ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
            <span>{isRunning ? '暂停执行' : '开始执行'}</span>
          </button>
          <button className="flex items-center space-x-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors">
            <Square className="w-5 h-5" />
            <span>停止执行</span>
          </button>
          <button className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            <RotateCcw className="w-5 h-5" />
            <span>重新执行</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow-md p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">总用例数</p>
              <p className="text-2xl font-bold text-gray-900">{currentExecution.total}</p>
            </div>
            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
              <Clock className="w-5 h-5 text-gray-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">已完成</p>
              <p className="text-2xl font-bold text-gray-900">{currentExecution.completed}</p>
            </div>
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">通过</p>
              <p className="text-2xl font-bold text-green-600">{currentExecution.passed}</p>
            </div>
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">失败</p>
              <p className="text-2xl font-bold text-red-600">{currentExecution.failed}</p>
            </div>
            <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
              <XCircle className="w-5 h-5 text-red-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md">
        <div className="p-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-800">执行结果</h3>
          <div className="mt-2">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-green-500 to-blue-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${(currentExecution.completed / currentExecution.total) * 100}%` }}
              ></div>
            </div>
            <p className="text-sm text-gray-600 mt-1">
              进度: {currentExecution.completed}/{currentExecution.total} ({Math.round((currentExecution.completed / currentExecution.total) * 100)}%)
            </p>
          </div>
        </div>

        <div className="divide-y divide-gray-200 max-h-96 overflow-y-auto">
          {executionResults.map((result) => (
            <div key={result.id} className="p-4 hover:bg-gray-50 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  {getStatusIcon(result.status)}
                  <div>
                    <h4 className="font-medium text-gray-900">{result.testCase}</h4>
                    <p className="text-sm text-gray-600">{result.message}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(result.status)}`}>
                      {getStatusText(result.status)}
                    </span>
                    <p className="text-sm text-gray-500 mt-1">
                      {result.status === 'running' ? '运行中...' : `${result.duration}s`}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">{result.startTime}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};