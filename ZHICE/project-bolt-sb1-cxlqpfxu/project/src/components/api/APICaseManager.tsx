import React, { useState } from 'react';
import { Plus, Search, Download, Upload, Edit, Trash2, Copy, Play, FileText, ChevronRight, ChevronDown, Folder, FolderOpen, GitBranch } from 'lucide-react';

interface APICase {
  id: string;
  name: string;
  interfaceId: string;
  interfaceName: string;
  groupId: string;
  priority: 'high' | 'medium' | 'low';
  status: 'passed' | 'failed' | 'pending';
  lastExecution: string;
  steps: APIStep[];
  tags: string[];
  description: string;
}

interface APIStep {
  id: string;
  interfaceId: string;
  interfaceName: string;
  parameters: Record<string, any>;
  assertions: string[];
  dependencies: string[];
}

interface CaseGroup {
  id: string;
  name: string;
  parentId?: string;
  children?: CaseGroup[];
}

interface APICaseManagerProps {
  selectedProject: string | null;
}

export const APICaseManager: React.FC<APICaseManagerProps> = ({ selectedProject }) => {
  const [groups] = useState<CaseGroup[]>([
    {
      id: '1',
      name: '用户模块测试',
      children: [
        { id: '1-1', name: '登录测试', parentId: '1' },
        { id: '1-2', name: '用户信息测试', parentId: '1' }
      ]
    },
    {
      id: '2',
      name: '订单模块测试',
      children: [
        { id: '2-1', name: '订单创建测试', parentId: '2' },
        { id: '2-2', name: '订单查询测试', parentId: '2' }
      ]
    },
    { id: '3', name: '商品模块测试' }
  ]);

  const [cases] = useState<APICase[]>([
    {
      id: '1',
      name: '用户登录成功测试',
      interfaceId: '1',
      interfaceName: '用户登录',
      groupId: '1-1',
      priority: 'high',
      status: 'passed',
      lastExecution: '2025-01-20 10:30',
      steps: [
        {
          id: '1',
          interfaceId: '1',
          interfaceName: '用户登录',
          parameters: { username: 'test', password: '123456' },
          assertions: ['状态码 = 200', '响应包含token'],
          dependencies: []
        }
      ],
      tags: ['登录', '核心功能'],
      description: '测试用户正常登录流程'
    },
    {
      id: '2',
      name: '订单创建流程测试',
      interfaceId: '3',
      interfaceName: '创建订单',
      groupId: '2-1',
      priority: 'high',
      status: 'failed',
      lastExecution: '2025-01-20 09:15',
      steps: [
        {
          id: '1',
          interfaceId: '1',
          interfaceName: '用户登录',
          parameters: { username: 'test', password: '123456' },
          assertions: ['状态码 = 200'],
          dependencies: []
        },
        {
          id: '2',
          interfaceId: '3',
          interfaceName: '创建订单',
          parameters: { productId: '123', quantity: 1 },
          assertions: ['状态码 = 201', '返回订单ID'],
          dependencies: ['token']
        }
      ],
      tags: ['订单', '流程测试'],
      description: '测试完整的订单创建流程'
    }
  ]);

  const [selectedGroupId, setSelectedGroupId] = useState<string>('');
  const [expandedGroups, setExpandedGroups] = useState<string[]>(['1', '2']);
  const [searchTerm, setSearchTerm] = useState('');
  const [showCaseModal, setShowCaseModal] = useState(false);
  const [showFlowView, setShowFlowView] = useState(false);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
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

  const toggleGroup = (groupId: string) => {
    setExpandedGroups(prev => 
      prev.includes(groupId) 
        ? prev.filter(id => id !== groupId)
        : [...prev, groupId]
    );
  };

  const renderGroup = (group: CaseGroup, level = 0) => {
    const isExpanded = expandedGroups.includes(group.id);
    const isSelected = selectedGroupId === group.id;
    const hasChildren = group.children && group.children.length > 0;
    
    return (
      <div key={group.id}>
        <div
          className={`flex items-center space-x-2 px-3 py-2 rounded-lg cursor-pointer transition-colors ${
            isSelected ? 'bg-blue-50 text-blue-600' : 'hover:bg-gray-50'
          }`}
          style={{ paddingLeft: `${12 + level * 20}px` }}
          onClick={() => {
            setSelectedGroupId(group.id);
            if (hasChildren) toggleGroup(group.id);
          }}
        >
          {hasChildren ? (
            isExpanded ? (
              <ChevronDown className="w-4 h-4 text-gray-500" />
            ) : (
              <ChevronRight className="w-4 h-4 text-gray-500" />
            )
          ) : (
            <div className="w-4 h-4" />
          )}
          {hasChildren ? (
            isExpanded ? (
              <FolderOpen className="w-4 h-4 text-blue-600" />
            ) : (
              <Folder className="w-4 h-4 text-gray-600" />
            )
          ) : (
            <Folder className="w-4 h-4 text-gray-600" />
          )}
          <span className="text-sm font-medium">{group.name}</span>
          <span className="text-xs text-gray-500">
            ({cases.filter(c => c.groupId === group.id).length})
          </span>
        </div>
        {isExpanded && hasChildren && (
          <div>
            {group.children!.map(child => renderGroup(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  const filteredCases = cases.filter(testCase => {
    const matchesSearch = testCase.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         testCase.interfaceName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGroup = !selectedGroupId || testCase.groupId === selectedGroupId;
    return matchesSearch && matchesGroup;
  });

  if (!selectedProject) {
    return (
      <div className="p-6 flex items-center justify-center h-full">
        <div className="text-center">
          <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-600 mb-2">请选择项目</h3>
          <p className="text-gray-500">请先从项目管理中选择一个项目来管理API用例</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">API用例管理</h2>
          <p className="text-gray-600 mt-1">管理API自动化测试用例和流程编排</p>
        </div>
        <div className="flex space-x-3">
          <button 
            onClick={() => setShowFlowView(!showFlowView)}
            className="flex items-center space-x-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors"
          >
            <GitBranch className="w-5 h-5" />
            <span>{showFlowView ? '列表视图' : '流程图视图'}</span>
          </button>
          <button className="flex items-center space-x-2 bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors">
            <Upload className="w-5 h-5" />
            <span>批量导入</span>
          </button>
          <button className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
            <Download className="w-5 h-5" />
            <span>批量导出</span>
          </button>
          <button 
            onClick={() => setShowCaseModal(true)}
            className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-5 h-5" />
            <span>新建用例</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* 左侧分组树 */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md">
            <div className="p-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-800">用例分组</h3>
            </div>
            <div className="p-4 space-y-1 max-h-96 overflow-y-auto">
              <div
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg cursor-pointer transition-colors ${
                  selectedGroupId === '' ? 'bg-blue-50 text-blue-600' : 'hover:bg-gray-50'
                }`}
                onClick={() => setSelectedGroupId('')}
              >
                <FileText className="w-4 h-4 text-gray-600" />
                <span className="text-sm font-medium">全部用例</span>
                <span className="text-xs text-gray-500">({cases.length})</span>
              </div>
              {groups.map(group => renderGroup(group))}
            </div>
          </div>
        </div>

        {/* 右侧用例列表 */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-lg shadow-md">
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-800">
                  用例列表 {selectedGroupId && `- ${groups.find(g => g.id === selectedGroupId)?.name}`}
                </h3>
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="搜索用例..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64"
                    />
                  </div>
                </div>
              </div>
            </div>

            {showFlowView ? (
              <div className="p-6">
                <div className="text-center py-12">
                  <GitBranch className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-600 mb-2">流程图视图</h3>
                  <p className="text-gray-500">可视化展示用例执行流程和步骤依赖关系</p>
                </div>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">用例名称</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">所属接口</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">优先级</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">状态</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">最近执行</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">操作</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredCases.map((testCase) => (
                      <tr key={testCase.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div>
                            <div className="text-sm font-medium text-gray-900">{testCase.name}</div>
                            <div className="text-sm text-gray-500">{testCase.description}</div>
                            <div className="flex flex-wrap gap-1 mt-1">
                              {testCase.tags.map((tag, index) => (
                                <span key={index} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{testCase.interfaceName}</div>
                          <div className="text-sm text-gray-500">{testCase.steps.length} 个步骤</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getPriorityColor(testCase.priority)}`}>
                            {testCase.priority === 'high' ? '高' : testCase.priority === 'medium' ? '中' : '低'}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(testCase.status)}`}>
                            {testCase.status === 'passed' ? '通过' : testCase.status === 'failed' ? '失败' : '待执行'}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {testCase.lastExecution}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex items-center space-x-2">
                            <button className="text-blue-600 hover:text-blue-900 transition-colors" title="执行">
                              <Play className="w-4 h-4" />
                            </button>
                            <button className="text-gray-600 hover:text-gray-900 transition-colors" title="编辑">
                              <Edit className="w-4 h-4" />
                            </button>
                            <button className="text-gray-600 hover:text-gray-900 transition-colors" title="复制">
                              <Copy className="w-4 h-4" />
                            </button>
                            <button className="text-red-600 hover:text-red-900 transition-colors" title="删除">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 新建用例弹窗 */}
      {showCaseModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-6xl max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-semibold mb-4">新建API用例</h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">用例名称</label>
                  <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">所属分组</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option value="">选择分组</option>
                    {groups.map(group => (
                      <option key={group.id} value={group.id}>{group.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">优先级</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option value="high">高</option>
                    <option value="medium">中</option>
                    <option value="low">低</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">用例描述</label>
                  <textarea className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent" rows={3}></textarea>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">标签</label>
                  <input type="text" placeholder="用逗号分隔多个标签" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">步骤编排</label>
                  <div className="border border-gray-300 rounded-md p-4 space-y-3">
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                      <div className="flex items-center space-x-3">
                        <span className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs">1</span>
                        <div>
                          <div className="font-medium text-sm">用户登录</div>
                          <div className="text-xs text-gray-500">POST /api/auth/login</div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button className="text-gray-600 hover:text-gray-800">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="text-red-600 hover:text-red-800">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <button className="w-full py-2 border-2 border-dashed border-gray-300 rounded-md text-gray-500 hover:border-blue-500 hover:text-blue-600 transition-colors">
                      + 添加步骤
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">断言配置</label>
                  <div className="space-y-2">
                    <div className="flex space-x-2">
                      <select className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                        <option value="status">状态码</option>
                        <option value="response">响应体</option>
                        <option value="header">响应头</option>
                      </select>
                      <input type="text" placeholder="断言条件" className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                      <button className="px-3 py-2 bg-red-600 text-white rounded-md hover:bg-red-700">删除</button>
                    </div>
                    <button className="text-blue-600 hover:text-blue-800 text-sm">+ 添加断言</button>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex justify-end space-x-3 mt-6">
              <button 
                onClick={() => setShowCaseModal(false)}
                className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
              >
                取消
              </button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
                保存用例
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};