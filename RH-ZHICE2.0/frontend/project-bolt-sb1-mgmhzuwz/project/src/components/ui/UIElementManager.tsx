import React, { useState } from 'react';
import { Monitor, Plus, Search, Download, Upload, Edit, Trash2, Copy, Eye, ChevronRight, ChevronDown, Folder, FolderOpen } from 'lucide-react';

interface UIElement {
  id: string;
  name: string;
  pageId: string;
  pageName: string;
  locatorType: 'id' | 'xpath' | 'css' | 'name' | 'class';
  locatorValue: string;
  description: string;
  screenshot?: string;
  lastModified: string;
}

interface UIPage {
  id: string;
  name: string;
  url: string;
  parentId?: string;
  children?: UIPage[];
}

interface UIElementManagerProps {
  selectedProject: string | null;
}

export const UIElementManager: React.FC<UIElementManagerProps> = ({ selectedProject }) => {
  const [pages] = useState<UIPage[]>([
    {
      id: '1',
      name: '用户模块',
      url: '',
      children: [
        { id: '1-1', name: '登录页面', url: '/login', parentId: '1' },
        { id: '1-2', name: '注册页面', url: '/register', parentId: '1' },
        { id: '1-3', name: '个人中心', url: '/profile', parentId: '1' }
      ]
    },
    {
      id: '2',
      name: '商品模块',
      url: '',
      children: [
        { id: '2-1', name: '商品列表', url: '/products', parentId: '2' },
        { id: '2-2', name: '商品详情', url: '/product/:id', parentId: '2' }
      ]
    },
    { id: '3', name: '订单页面', url: '/orders' }
  ]);

  const [elements] = useState<UIElement[]>([
    {
      id: '1',
      name: '用户名输入框',
      pageId: '1-1',
      pageName: '登录页面',
      locatorType: 'id',
      locatorValue: 'username',
      description: '用户登录时输入用户名的文本框',
      lastModified: '2025-01-20 10:30'
    },
    {
      id: '2',
      name: '密码输入框',
      pageId: '1-1',
      pageName: '登录页面',
      locatorType: 'id',
      locatorValue: 'password',
      description: '用户登录时输入密码的文本框',
      lastModified: '2025-01-20 10:25'
    },
    {
      id: '3',
      name: '登录按钮',
      pageId: '1-1',
      pageName: '登录页面',
      locatorType: 'xpath',
      locatorValue: '//button[@type="submit"]',
      description: '提交登录表单的按钮',
      lastModified: '2025-01-20 10:20'
    },
    {
      id: '4',
      name: '商品标题',
      pageId: '2-1',
      pageName: '商品列表',
      locatorType: 'css',
      locatorValue: '.product-title',
      description: '商品列表中的商品标题元素',
      lastModified: '2025-01-19 16:45'
    }
  ]);

  const [selectedPageId, setSelectedPageId] = useState<string>('');
  const [expandedPages, setExpandedPages] = useState<string[]>(['1', '2']);
  const [searchTerm, setSearchTerm] = useState('');
  const [showElementModal, setShowElementModal] = useState(false);

  const getLocatorTypeColor = (type: string) => {
    switch (type) {
      case 'id': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'xpath': return 'bg-green-100 text-green-800 border-green-200';
      case 'css': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'name': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'class': return 'bg-pink-100 text-pink-800 border-pink-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const togglePage = (pageId: string) => {
    setExpandedPages(prev => 
      prev.includes(pageId) 
        ? prev.filter(id => id !== pageId)
        : [...prev, pageId]
    );
  };

  const renderPage = (page: UIPage, level = 0) => {
    const isExpanded = expandedPages.includes(page.id);
    const isSelected = selectedPageId === page.id;
    const hasChildren = page.children && page.children.length > 0;
    
    return (
      <div key={page.id}>
        <div
          className={`flex items-center space-x-2 px-3 py-2 rounded-lg cursor-pointer transition-colors ${
            isSelected ? 'bg-blue-50 text-blue-600' : 'hover:bg-gray-50'
          }`}
          style={{ paddingLeft: `${12 + level * 20}px` }}
          onClick={() => {
            setSelectedPageId(page.id);
            if (hasChildren) togglePage(page.id);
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
            <Monitor className="w-4 h-4 text-gray-600" />
          )}
          <div className="flex-1">
            <span className="text-sm font-medium">{page.name}</span>
            {page.url && <div className="text-xs text-gray-500">{page.url}</div>}
          </div>
          <span className="text-xs text-gray-500">
            ({elements.filter(e => e.pageId === page.id).length})
          </span>
        </div>
        {isExpanded && hasChildren && (
          <div>
            {page.children!.map(child => renderPage(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  const filteredElements = elements.filter(element => {
    const matchesSearch = element.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         element.locatorValue.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPage = !selectedPageId || element.pageId === selectedPageId;
    return matchesSearch && matchesPage;
  });

  if (!selectedProject) {
    return (
      <div className="p-6 flex items-center justify-center h-full">
        <div className="text-center">
          <Monitor className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-600 mb-2">请选择项目</h3>
          <p className="text-gray-500">请先从项目管理中选择一个项目来管理UI元素</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">UI元素管理</h2>
          <p className="text-gray-600 mt-1">管理页面元素定位和属性配置</p>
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
            onClick={() => setShowElementModal(true)}
            className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-5 h-5" />
            <span>新建元素</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* 左侧页面树 */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md">
            <div className="p-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-800">页面结构</h3>
            </div>
            <div className="p-4 space-y-1 max-h-96 overflow-y-auto">
              <div
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg cursor-pointer transition-colors ${
                  selectedPageId === '' ? 'bg-blue-50 text-blue-600' : 'hover:bg-gray-50'
                }`}
                onClick={() => setSelectedPageId('')}
              >
                <Monitor className="w-4 h-4 text-gray-600" />
                <span className="text-sm font-medium">全部元素</span>
                <span className="text-xs text-gray-500">({elements.length})</span>
              </div>
              {pages.map(page => renderPage(page))}
            </div>
          </div>
        </div>

        {/* 右侧元素列表 */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-lg shadow-md">
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-800">
                  元素列表 {selectedPageId && `- ${pages.find(p => p.id === selectedPageId)?.name}`}
                </h3>
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="搜索元素..."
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
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">元素名称</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">所属页面</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">定位方式</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">定位表达式</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">最近修改</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">操作</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredElements.map((element) => (
                    <tr key={element.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm font-medium text-gray-900">{element.name}</div>
                          <div className="text-sm text-gray-500">{element.description}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{element.pageName}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getLocatorTypeColor(element.locatorType)}`}>
                          {element.locatorType.toUpperCase()}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <code className="text-sm text-gray-600 bg-gray-100 px-2 py-1 rounded max-w-xs block truncate">
                          {element.locatorValue}
                        </code>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {element.lastModified}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex items-center space-x-2">
                          <button className="text-blue-600 hover:text-blue-900 transition-colors" title="查看">
                            <Eye className="w-4 h-4" />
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

      {/* 新建元素弹窗 */}
      {showElementModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl">
            <h3 className="text-lg font-semibold mb-4">新建UI元素</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">元素名称</label>
                <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">所属页面</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option value="">选择页面</option>
                  {pages.map(page => (
                    <option key={page.id} value={page.id}>{page.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">定位方式</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option value="id">ID</option>
                  <option value="xpath">XPath</option>
                  <option value="css">CSS Selector</option>
                  <option value="name">Name</option>
                  <option value="class">Class Name</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">定位表达式</label>
                <input type="text" placeholder="例如: #username" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">元素描述</label>
                <textarea className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent" rows={3}></textarea>
              </div>
            </div>
            <div className="flex justify-end space-x-3 mt-6">
              <button 
                onClick={() => setShowElementModal(false)}
                className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
              >
                取消
              </button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
                保存元素
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};