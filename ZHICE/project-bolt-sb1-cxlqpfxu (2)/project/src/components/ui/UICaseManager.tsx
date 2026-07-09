import React, { useState } from 'react';
import { MousePointer, Plus, Search, Download, Upload, Edit, Trash2, Copy, Play, ChevronRight, ChevronDown, Folder, FolderOpen, GitBranch } from 'lucide-react';

interface UICase {
  id: string;
  name: string;
  pageId: string;
  pageName: string;
  groupId: string;
  priority: 'high' | 'medium' | 'low';
  status: 'passed' | 'failed' | 'pending';
  lastExecution: string;
  steps: UIStep[];
  tags: string[];
  description: string;
}

interface UIStep {
  id: string;
  action: 'click' | 'input' | 'select' | 'wait' | 'assert';
  elementId: string;
  elementName: string;
  value?: string;
  description: string;
}

interface CaseGroup {
  id: string;
  name: string;
  parentId?: string;
  children?: CaseGroup[];
}

interface UICaseManagerProps {
  selectedProject: string | null;
}

export const UICaseManager: React.FC<UICaseManagerProps> = ({ selectedProject }) => {
  const [groups] = useState<CaseGroup[]>([
    {
      id: '1',
      name: '用户功能测试',
      children: [
        { id: '1-1', name: '登录测试', parentId: '1' },
        { id: '1-2', name: '注册测试', parentId: '1' }
      ]
    },
    {
      id: '2',
      name: '商品功能测试',
      children: [
        { id: '2-1', name: '商品浏览', parentId: '2' },
        { id: '2-2', name: '商品搜索', parentId: '2' }
      ]
    },
    { id: '3', name: '订单功能测试' }
  ]);

  const [cases] = useState<UICase[]>([
    {
      id: '1',
      name: '用户登录成功流程',
      pageId: '1-1',
      pageName: '登录页面',
      groupId: '1-1',
      priority: 'high',
      status: 'passed',
      lastExecution: '2025-01-20 10:30',
      steps: [
        {
          id: '1',
          action: 'input',
          elementId: '1',
          elementName: '用户名输入框',
          value: 'testuser',
          description: '输入用户名'
        },
        {
          id: '2',
          action: 'input',
          elementId: '2',
          elementName: '密码输入框',
          value: 'password123',
          description: '输入密码'
        },
        {
          id: '3',
          action: 'click',
          elementId: '3',
          elementName: '登录按钮',
          description: '点击登录按钮'
        },
        {
          id: '4',
          action: 'assert',
          elementId: '4',
          elementName: '用户头像',
          description: '验证登录成功'
        }
      ],
      tags: ['登录', '核心功能'],
      description: '测试用户正常登录流程'
    },
    {
      id: '2',
      name: '商品搜索功能测试',
      pageId: '2-1',
      pageName: '商品列表',
      groupId: '2-2',
      priority: 'medium',
      status: 'failed',
      lastExecution: '2025-01-20 09:15',
      steps: [
        {
          id: '1',
          action: 'input',
          elementId: '5',
          elementName: '搜索框',
          value: 'iPhone',
          description: '输入搜索关键词'
        },
        {
          id: '2',
          action: 'click',
          elementId: '6',
          elementName: '搜索按钮',
          description: '点击搜索按钮'
        },
        {
          id: '3',
          action: 'assert',
          elementId: '7',
          elementName: '搜索结果',
          description: '验证搜索结果显示'
        }
      ],
      tags: ['搜索', '商品'],
      description: '测试商品搜索功能'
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

  const getActionColor = (action: string) => {
    switch (action) {
      case 'click': return 'bg-blue-100 text-blue-800';
      case 'input': return 'bg-green-100 text-green-800';
      case 'select': return 'bg-purple-100 text-purple-800';
      case 'wait': return 'bg-yellow-100 text-yellow-800';
      case 'assert': return 'bg-red-100 text-red-800';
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
                         testCase.pageName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGroup = !selectedGroupId || testCase.groupId === selectedGroupId;
    return matchesSearch && matchesGroup;
  });

  if (!selectedProject) {
    return (
      <div className="p-6 flex items-center justify-center h-full">
        <div className="text-center">
          <MousePointer className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-600 mb-2">请选择项目</h3>
          <p className="text-gray-500">请先从项目管理中选择一个项目来管理UI用例</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">UI用例管理</h2>
          <p className="text-gray-600 mt-1">管理UI自动化测试用例和步骤编排</p>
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
                <MousePointer className="w-4 h-4 text-gray-600" />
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
                  <p className="text-gray-500">可视化展示UI用例执行流程和步骤顺序</p>
                </div>
              </div>
            ) : (
              <div className="divide-y divide-gray-200">
                {filteredCases.map((testCase) => (
                  <div key={testCase.id} className="p-6 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <h4 className="font-medium text-gray-900 text-lg">{testCase.name}</h4>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getPriorityColor(testCase.priority)}`}>
                            {testCase.priority === 'high' ? '高' : testCase.priority === 'medium' ? '中' : '低'}
                          </span>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(testCase.status)}`}>
                            {testCase.status === 'passed' ? '通过' : testCase.status === 'failed' ? '失败' : '待执行'}
                          </span>
                        </div>
                        <p className="text-gray-600 mb-3">{testCase.description}</p>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm mb-4">
                          <div>
                            <span className="text-gray-500">所属页面:</span>
                            <span className="ml-1 font-medium">{testCase.pageName}</span>
                          </div>
                          <div>
                            <span className="text-gray-500">步骤数:</span>
                            <span className="ml-1 font-medium">{testCase.steps.length}</span>
                          </div>
                          <div>
                            <span className="text-gray-500">最近执行:</span>
                            <span className="ml-1 font-medium">{testCase.lastExecution}</span>
                          </div>
                        </div>
                        <div className="mb-3">
                          <h5 className="text-sm font-medium text-gray-700 mb-2">执行步骤:</h5>
                          <div className="space-y-2">
                            {testCase.steps.map((step, index) => (
                              <div key={step.id} className="flex items-center space-x-3 text-sm">
                                <span className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs">
                                  {index + 1}
                                </span>
                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getActionColor(step.action)}`}>
                                  {step.action.toUpperCase()}
                                </span>
                                <span className="text-gray-600">{step.elementName}</span>
                                {step.value && (
                                  <span className="text-gray-500">= "{step.value}"</span>
                                )}
                                <span className="text-gray-500">- {step.description}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {testCase.tags.map((tag, index) => (
                            <span key={index} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="flex items-center space-x-2 ml-4">
                        <button className="flex items-center space-x-2 bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm">
                          <Play className="w-4 h-4" />
                          <span>执行</span>
                        </button>
                        <button className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors text-sm">
                          <Edit className="w-4 h-4" />
                          <span>编辑</span>
                        </button>
                        <button className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors text-sm">
                          <Copy className="w-4 h-4" />
                          <span>复制</span>
                        </button>
                        <button className="flex items-center space-x-2 text-red-600 hover:text-red-800 px-3 py-2 rounded-lg hover:bg-red-50 transition-colors text-sm">
                          <Trash2 className="w-4 h-4" />
                          <span>删除</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 新建用例弹窗 */}
      {showCaseModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-6xl max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-semibold mb-4">新建UI用例</h3>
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
                          <div className="font-medium text-sm">点击登录按钮</div>
                          <div className="text-xs text-gray-500">click - 登录按钮</div>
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
                        <option value="visible">元素可见</option>
                        <option value="text">文本内容</option>
                        <option value="attribute">元素属性</option>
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