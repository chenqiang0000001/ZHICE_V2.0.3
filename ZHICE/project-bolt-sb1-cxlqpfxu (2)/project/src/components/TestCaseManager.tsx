import React, { useState } from 'react';
import { Plus, FileText, Download, Upload, Search, Filter, Edit, Trash2, Play, CheckCircle, XCircle, Globe, Monitor } from 'lucide-react';

interface TestCase {
  id: string;
  name: string;
  type: 'api' | 'ui';
  url: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  status: 'passed' | 'failed' | 'pending';
  lastRun: string;
  assertions: string[];
  tags: string[];
}

interface TestCaseManagerProps {
  selectedProject: string | null;
}

export const TestCaseManager: React.FC<TestCaseManagerProps> = ({ selectedProject }) => {
  const [testCases] = useState<TestCase[]>([
    {
      id: '1',
      name: '用户登录接口测试',
      type: 'api',
      url: '/api/auth/login',
      method: 'POST',
      status: 'passed',
      lastRun: '2025-01-20 10:30',
      assertions: ['状态码 = 200', '响应包含token', '登录成功'],
      tags: ['认证', '核心功能']
    },
    {
      id: '2',
      name: '获取用户信息',
      type: 'api',
      url: '/api/user/profile',
      method: 'GET',
      status: 'passed',
      lastRun: '2025-01-20 10:25',
      assertions: ['状态码 = 200', '返回用户信息', '字段完整性'],
      tags: ['用户', '基础']
    },
    {
      id: '3',
      name: '商品列表查询',
      type: 'api',
      url: '/api/products',
      method: 'GET',
      status: 'failed',
      lastRun: '2025-01-20 09:15',
      assertions: ['状态码 = 200', '返回商品数组', '分页信息'],
      tags: ['商品', '查询']
    },
    {
      id: '4',
      name: '订单创建',
      type: 'api',
      url: '/api/orders',
      method: 'POST',
      status: 'pending',
      lastRun: '2025-01-19 16:45',
      assertions: ['状态码 = 201', '返回订单ID', '扣减库存'],
      tags: ['订单', '核心功能']
    },
    {
      id: '5',
      name: '登录页面UI测试',
      type: 'ui',
      url: '/login',
      method: 'GET',
      status: 'passed',
      lastRun: '2025-01-20 11:00',
      assertions: ['页面标题正确', '登录按钮可见', '输入框可交互'],
      tags: ['UI', '登录']
    },
    {
      id: '6',
      name: '商品列表页面测试',
      type: 'ui',
      url: '/products',
      method: 'GET',
      status: 'failed',
      lastRun: '2025-01-20 10:45',
      assertions: ['商品卡片显示', '分页功能正常', '搜索框可用'],
      tags: ['UI', '商品']
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterType, setFilterType] = useState<string>('all');
  const [showExcelView, setShowExcelView] = useState(false);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'passed': return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'failed': return <XCircle className="w-5 h-5 text-red-600" />;
      case 'pending': return <div className="w-5 h-5 rounded-full bg-yellow-500" />;
      default: return <div className="w-5 h-5 rounded-full bg-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'passed': return 'bg-green-100 text-green-800';
      case 'failed': return 'bg-red-100 text-red-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getMethodColor = (method: string) => {
    switch (method) {
      case 'GET': return 'bg-blue-100 text-blue-800';
      case 'POST': return 'bg-green-100 text-green-800';
      case 'PUT': return 'bg-yellow-100 text-yellow-800';
      case 'DELETE': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredTestCases = testCases.filter(testCase => {
    const matchesSearch = testCase.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         testCase.url.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || testCase.status === filterStatus;
    const matchesType = filterType === 'all' || testCase.type === filterType;
    return matchesSearch && matchesFilter && matchesType;
  });

  if (!selectedProject) {
    return (
      <div className="p-6 flex items-center justify-center h-full">
        <div className="text-center">
          <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-600 mb-2">请选择项目</h3>
          <p className="text-gray-500">请先从项目管理中选择一个项目来查看测试用例</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">测试用例管理</h2>
          <p className="text-gray-600 mt-1">管理和编辑Excel驱动的测试用例</p>
        </div>
        <div className="flex space-x-3">
          <button 
            onClick={() => setShowExcelView(!showExcelView)}
            className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
          >
            <FileText className="w-5 h-5" />
            <span>{showExcelView ? '列表视图' : 'Excel视图'}</span>
          </button>
          <button className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            <Upload className="w-5 h-5" />
            <span>导入Excel</span>
          </button>
          <button className="flex items-center space-x-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors">
            <Plus className="w-5 h-5" />
            <span>新建用例</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md">
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="搜索测试用例..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64"
                />
              </div>
              <select 
                value={filterStatus} 
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">所有状态</option>
                <option value="passed">通过</option>
                <option value="failed">失败</option>
                <option value="pending">待执行</option>
              </select>
              <select 
                value={filterType} 
                onChange={(e) => setFilterType(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">所有类型</option>
                <option value="api">接口测试</option>
                <option value="ui">UI测试</option>
              </select>
            </div>
            <div className="flex items-center space-x-2">
              <button className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors">
                <Download className="w-4 h-4" />
                <span>导出</span>
              </button>
              <button className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors">
                <Filter className="w-4 h-4" />
                <span>过滤</span>
              </button>
            </div>
          </div>
        </div>

        {showExcelView ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">用例名称</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">类型</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">URL</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">方法</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">请求体</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">断言1</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">断言2</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">断言3</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">标识1</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">标识2</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">标识3</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredTestCases.map((testCase) => (
                  <tr key={testCase.id} className="hover:bg-gray-50">
                    <td className="px-4 py-4 text-sm text-gray-900">{testCase.name}</td>
                    <td className="px-4 py-4 text-sm">
                      <div className="flex items-center space-x-1">
                        {testCase.type === 'api' ? (
                          <Globe className="w-4 h-4 text-blue-600" />
                        ) : (
                          <Monitor className="w-4 h-4 text-green-600" />
                        )}
                        <span className={`text-xs font-medium ${testCase.type === 'api' ? 'text-blue-600' : 'text-green-600'}`}>
                          {testCase.type === 'api' ? 'API' : 'UI'}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-600">{testCase.url}</td>
                    <td className="px-4 py-4 text-sm">
                      {testCase.type === 'api' && (
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getMethodColor(testCase.method)}`}>
                          {testCase.method}
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-600">{"{ username: 'test', password: '123' }"}</td>
                    <td className="px-4 py-4 text-sm text-gray-600">{testCase.assertions[0] || ''}</td>
                    <td className="px-4 py-4 text-sm text-gray-600">{testCase.assertions[1] || ''}</td>
                    <td className="px-4 py-4 text-sm text-gray-600">{testCase.assertions[2] || ''}</td>
                    <td className="px-4 py-4 text-sm text-gray-600">{testCase.tags[0] || ''}</td>
                    <td className="px-4 py-4 text-sm text-gray-600">{testCase.tags[1] || ''}</td>
                    <td className="px-4 py-4 text-sm text-gray-600">{testCase.tags[2] || ''}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {filteredTestCases.map((testCase) => (
              <div key={testCase.id} className="p-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    {getStatusIcon(testCase.status)}
                    <div>
                      <div className="flex items-center space-x-2">
                        <h3 className="font-medium text-gray-900">{testCase.name}</h3>
                        <div className="flex items-center space-x-1">
                          {testCase.type === 'api' ? (
                            <Globe className="w-4 h-4 text-blue-600" />
                          ) : (
                            <Monitor className="w-4 h-4 text-green-600" />
                          )}
                          <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                            testCase.type === 'api' ? 'bg-blue-100 text-blue-600' : 'bg-green-100 text-green-600'
                          }`}>
                            {testCase.type === 'api' ? 'API' : 'UI'}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2 mt-1">
                        {testCase.type === 'api' && (
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getMethodColor(testCase.method)}`}>
                            {testCase.method}
                          </span>
                        )}
                        <span className="text-sm text-gray-600">{testCase.url}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(testCase.status)}`}>
                      {testCase.status === 'passed' ? '通过' : testCase.status === 'failed' ? '失败' : '待执行'}
                    </span>
                    <span className="text-sm text-gray-500">最后运行: {testCase.lastRun}</span>
                    <button className="p-1 text-gray-400 hover:text-blue-600 transition-colors">
                      <Play className="w-4 h-4" />
                    </button>
                    <button className="p-1 text-gray-400 hover:text-gray-600 transition-colors">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button className="p-1 text-gray-400 hover:text-red-600 transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {testCase.assertions.map((assertion, index) => (
                    <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs">
                      {assertion}
                    </span>
                  ))}
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {testCase.tags.map((tag, index) => (
                    <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};