import React, { useState } from 'react';
import { Plus, Search, Download, Upload, Edit, Trash2, Copy, Play, Globe, ChevronRight, ChevronDown, Folder, FolderOpen } from 'lucide-react';

interface APIInterface {
  id: string;
  name: string;
  path: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  groupId: string;
  tags: string[];
  lastModified: string;
  description: string;
}

interface APIGroup {
  id: string;
  name: string;
  parentId?: string;
  children?: APIGroup[];
}

interface APIInterfaceManagerProps {
  selectedProject: string | null;
}

export const APIInterfaceManager: React.FC<APIInterfaceManagerProps> = ({ selectedProject }) => {
  const [groups] = useState<APIGroup[]>([
    {
      id: '1',
      name: '用户模块',
      children: [
        { id: '1-1', name: '用户认证', parentId: '1' },
        { id: '1-2', name: '用户信息', parentId: '1' }
      ]
    },
    {
      id: '2',
      name: '订单模块',
      children: [
        { id: '2-1', name: '订单管理', parentId: '2' },
        { id: '2-2', name: '支付处理', parentId: '2' }
      ]
    },
    { id: '3', name: '商品模块' }
  ]);

  const [interfaces] = useState<APIInterface[]>([
    {
      id: '1',
      name: '用户登录',
      path: '/api/auth/login',
      method: 'POST',
      groupId: '1-1',
      tags: ['认证', '核心'],
      lastModified: '2025-01-20 10:30',
      description: '用户登录接口'
    },
    {
      id: '2',
      name: '获取用户信息',
      path: '/api/user/profile',
      method: 'GET',
      groupId: '1-2',
      tags: ['用户', '基础'],
      lastModified: '2025-01-20 09:15',
      description: '获取当前用户详细信息'
    },
    {
      id: '3',
      name: '创建订单',
      path: '/api/orders',
      method: 'POST',
      groupId: '2-1',
      tags: ['订单', '核心'],
      lastModified: '2025-01-19 16:45',
      description: '创建新订单'
    },
    {
      id: '4',
      name: '商品列表',
      path: '/api/products',
      method: 'GET',
      groupId: '3',
      tags: ['商品', '查询'],
      lastModified: '2025-01-19 14:20',
      description: '获取商品列表'
    }
  ]);

  const [selectedGroupId, setSelectedGroupId] = useState<string>('');
  const [expandedGroups, setExpandedGroups] = useState<string[]>(['1', '2']);
  const [searchTerm, setSearchTerm] = useState('');
  const [showInterfaceModal, setShowInterfaceModal] = useState(false);

  const getMethodColor = (method: string) => {
    switch (method) {
      case 'GET': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'POST': return 'bg-green-100 text-green-800 border-green-200';
      case 'PUT': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'DELETE': return 'bg-red-100 text-red-800 border-red-200';
      case 'PATCH': return 'bg-purple-100 text-purple-800 border-purple-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const toggleGroup = (groupId: string) => {
    setExpandedGroups(prev => 
      prev.includes(groupId) 
        ? prev.filter(id => id !== groupId)
        : [...prev, groupId]
    );
  };

  const renderGroup = (group: APIGroup, level = 0) => {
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
            ({interfaces.filter(i => i.groupId === group.id).length})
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

  const filteredInterfaces = interfaces.filter(iface => {
    const matchesSearch = iface.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         iface.path.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGroup = !selectedGroupId || iface.groupId === selectedGroupId;
    return matchesSearch && matchesGroup;
  });

  if (!selectedProject) {
    return (
      <div className="p-6 flex items-center justify-center h-full">
        <div className="text-center">
          <Globe className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-600 mb-2">请选择项目</h3>
          <p className="text-gray-500">请先从项目管理中选择一个项目来管理API接口</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">API接口管理</h2>
          <p className="text-gray-600 mt-1">Apifox模式的接口管理和调试</p>
        </div>
        <div className="flex space-x-3">
          <button className="flex items-center space-x-2 bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors">
            <Upload className="w-5 h-5" />
            <span>批量导入</span>
          </button>
          <button className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
            <Download className="w-5 h-5" />
            <span>批量导出</span>
          </button>
          <button 
            onClick={() => setShowInterfaceModal(true)}
            className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-5 h-5" />
            <span>新建接口</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* 左侧分组树 */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md">
            <div className="p-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-800">接口分组</h3>
            </div>
            <div className="p-4 space-y-1 max-h-96 overflow-y-auto">
              <div
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg cursor-pointer transition-colors ${
                  selectedGroupId === '' ? 'bg-blue-50 text-blue-600' : 'hover:bg-gray-50'
                }`}
                onClick={() => setSelectedGroupId('')}
              >
                <Globe className="w-4 h-4 text-gray-600" />
                <span className="text-sm font-medium">全部接口</span>
                <span className="text-xs text-gray-500">({interfaces.length})</span>
              </div>
              {groups.map(group => renderGroup(group))}
            </div>
          </div>
        </div>

        {/* 右侧接口列表 */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-lg shadow-md">
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-800">
                  接口列表 {selectedGroupId && `- ${groups.find(g => g.id === selectedGroupId)?.name}`}
                </h3>
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="搜索接口..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">接口名称</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">路径</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">方法</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">标签</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">最近修改</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">操作</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredInterfaces.map((iface) => (
                    <tr key={iface.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm font-medium text-gray-900">{iface.name}</div>
                          <div className="text-sm text-gray-500">{iface.description}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <code className="text-sm text-gray-600 bg-gray-100 px-2 py-1 rounded">{iface.path}</code>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getMethodColor(iface.method)}`}>
                          {iface.method}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-wrap gap-1">
                          {iface.tags.map((tag, index) => (
                            <span key={index} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {iface.lastModified}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex items-center space-x-2">
                          <button className="text-blue-600 hover:text-blue-900 transition-colors" title="调试">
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
          </div>
        </div>
      </div>

      {/* 新建接口弹窗 */}
      {showInterfaceModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-semibold mb-4">新建接口</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">接口名称</label>
                  <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">接口路径</label>
                  <input type="text" placeholder="/api/example" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">请求方法</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option value="GET">GET</option>
                    <option value="POST">POST</option>
                    <option value="PUT">PUT</option>
                    <option value="DELETE">DELETE</option>
                    <option value="PATCH">PATCH</option>
                  </select>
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
                  <label className="block text-sm font-medium text-gray-700 mb-1">接口描述</label>
                  <textarea className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent" rows={3}></textarea>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">请求头 (Headers)</label>
                  <div className="space-y-2">
                    <div className="flex space-x-2">
                      <input type="text" placeholder="Key" className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                      <input type="text" placeholder="Value" className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                      <button className="px-3 py-2 bg-red-600 text-white rounded-md hover:bg-red-700">删除</button>
                    </div>
                    <button className="text-blue-600 hover:text-blue-800 text-sm">+ 添加请求头</button>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">请求体 (Body)</label>
                  <div className="space-y-2">
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                      <option value="none">无</option>
                      <option value="json">JSON</option>
                      <option value="form">Form Data</option>
                      <option value="raw">Raw</option>
                    </select>
                    <textarea className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent" rows={4} placeholder="请求体内容"></textarea>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex justify-end space-x-3 mt-6">
              <button 
                onClick={() => setShowInterfaceModal(false)}
                className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
              >
                取消
              </button>
              <button className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors">
                调试接口
              </button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
                保存接口
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};