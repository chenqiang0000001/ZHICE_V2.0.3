import React, { useState } from 'react';
import { GitBranch, Plus, Play, Save, Download, Upload, Settings, Zap, ArrowRight, Circle } from 'lucide-react';

interface FlowNode {
  id: string;
  type: 'interface' | 'case' | 'condition' | 'loop' | 'parallel';
  name: string;
  position: { x: number; y: number };
  config: any;
  connections: string[];
}

interface APIFlow {
  id: string;
  name: string;
  description: string;
  nodes: FlowNode[];
  status: 'draft' | 'active' | 'archived';
  lastModified: string;
  creator: string;
}

interface APIFlowOrchestrationProps {
  selectedProject: string | null;
}

export const APIFlowOrchestration: React.FC<APIFlowOrchestrationProps> = ({ selectedProject }) => {
  const [flows] = useState<APIFlow[]>([
    {
      id: '1',
      name: '用户注册完整流程',
      description: '包含用户注册、邮箱验证、登录的完整流程测试',
      nodes: [
        {
          id: '1',
          type: 'interface',
          name: '用户注册',
          position: { x: 100, y: 100 },
          config: { interfaceId: '1', method: 'POST' },
          connections: ['2']
        },
        {
          id: '2',
          type: 'condition',
          name: '注册成功判断',
          position: { x: 300, y: 100 },
          config: { condition: 'status == 200' },
          connections: ['3']
        },
        {
          id: '3',
          type: 'interface',
          name: '用户登录',
          position: { x: 500, y: 100 },
          config: { interfaceId: '2', method: 'POST' },
          connections: []
        }
      ],
      status: 'active',
      lastModified: '2025-01-20 10:30',
      creator: '张三'
    },
    {
      id: '2',
      name: '订单处理流程',
      description: '从商品选择到订单完成的完整业务流程',
      nodes: [],
      status: 'draft',
      lastModified: '2025-01-19 16:45',
      creator: '李四'
    }
  ]);

  const [selectedFlow, setSelectedFlow] = useState<APIFlow | null>(null);
  const [showFlowEditor, setShowFlowEditor] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'draft': return 'bg-yellow-100 text-yellow-800';
      case 'archived': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active': return '活跃';
      case 'draft': return '草稿';
      case 'archived': return '已归档';
      default: return '未知';
    }
  };

  const getNodeTypeColor = (type: string) => {
    switch (type) {
      case 'interface': return 'bg-blue-100 border-blue-300 text-blue-800';
      case 'case': return 'bg-green-100 border-green-300 text-green-800';
      case 'condition': return 'bg-yellow-100 border-yellow-300 text-yellow-800';
      case 'loop': return 'bg-purple-100 border-purple-300 text-purple-800';
      case 'parallel': return 'bg-pink-100 border-pink-300 text-pink-800';
      default: return 'bg-gray-100 border-gray-300 text-gray-800';
    }
  };

  const renderFlowEditor = () => {
    if (!selectedFlow) return null;

    return (
      <div className="bg-white rounded-lg shadow-md">
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-800">{selectedFlow.name} - 流程编辑器</h3>
            <div className="flex items-center space-x-2">
              <button className="flex items-center space-x-2 bg-gray-600 text-white px-3 py-2 rounded-lg hover:bg-gray-700 transition-colors text-sm">
                <Settings className="w-4 h-4" />
                <span>配置</span>
              </button>
              <button className="flex items-center space-x-2 bg-green-600 text-white px-3 py-2 rounded-lg hover:bg-green-700 transition-colors text-sm">
                <Play className="w-4 h-4" />
                <span>执行</span>
              </button>
              <button className="flex items-center space-x-2 bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm">
                <Save className="w-4 h-4" />
                <span>保存</span>
              </button>
            </div>
          </div>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* 左侧工具栏 */}
            <div className="lg:col-span-1">
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-gray-800 mb-2">节点类型</h4>
                  <div className="space-y-2">
                    <div className="p-3 border border-blue-300 rounded-lg bg-blue-50 cursor-pointer hover:bg-blue-100 transition-colors">
                      <div className="flex items-center space-x-2">
                        <Circle className="w-4 h-4 text-blue-600" />
                        <span className="text-sm font-medium text-blue-800">接口调用</span>
                      </div>
                    </div>
                    <div className="p-3 border border-green-300 rounded-lg bg-green-50 cursor-pointer hover:bg-green-100 transition-colors">
                      <div className="flex items-center space-x-2">
                        <Circle className="w-4 h-4 text-green-600" />
                        <span className="text-sm font-medium text-green-800">用例执行</span>
                      </div>
                    </div>
                    <div className="p-3 border border-yellow-300 rounded-lg bg-yellow-50 cursor-pointer hover:bg-yellow-100 transition-colors">
                      <div className="flex items-center space-x-2">
                        <Circle className="w-4 h-4 text-yellow-600" />
                        <span className="text-sm font-medium text-yellow-800">条件判断</span>
                      </div>
                    </div>
                    <div className="p-3 border border-purple-300 rounded-lg bg-purple-50 cursor-pointer hover:bg-purple-100 transition-colors">
                      <div className="flex items-center space-x-2">
                        <Circle className="w-4 h-4 text-purple-600" />
                        <span className="text-sm font-medium text-purple-800">循环控制</span>
                      </div>
                    </div>
                    <div className="p-3 border border-pink-300 rounded-lg bg-pink-50 cursor-pointer hover:bg-pink-100 transition-colors">
                      <div className="flex items-center space-x-2">
                        <Circle className="w-4 h-4 text-pink-600" />
                        <span className="text-sm font-medium text-pink-800">并发执行</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 右侧画布 */}
            <div className="lg:col-span-3">
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 min-h-96 bg-gray-50 relative">
                <div className="text-center text-gray-500 mb-4">
                  <GitBranch className="w-8 h-8 mx-auto mb-2" />
                  <p>拖拽左侧节点到此处构建流程</p>
                </div>
                
                {/* 示例流程节点 */}
                {selectedFlow.nodes.map((node, index) => (
                  <div key={node.id} className="absolute">
                    <div 
                      className={`p-3 rounded-lg border-2 cursor-pointer ${getNodeTypeColor(node.type)}`}
                      style={{ 
                        left: node.position.x, 
                        top: node.position.y,
                        minWidth: '120px'
                      }}
                    >
                      <div className="text-sm font-medium">{node.name}</div>
                      <div className="text-xs opacity-75">{node.type}</div>
                    </div>
                    {/* 连接线 */}
                    {index < selectedFlow.nodes.length - 1 && (
                      <ArrowRight 
                        className="w-6 h-6 text-gray-400 absolute"
                        style={{ 
                          left: node.position.x + 120, 
                          top: node.position.y + 15 
                        }}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  if (!selectedProject) {
    return (
      <div className="p-6 flex items-center justify-center h-full">
        <div className="text-center">
          <GitBranch className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-600 mb-2">请选择项目</h3>
          <p className="text-gray-500">请先从项目管理中选择一个项目来管理API流程</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">API流程编排</h2>
          <p className="text-gray-600 mt-1">可视化编排复杂的API测试流程</p>
        </div>
        <div className="flex space-x-3">
          <button className="flex items-center space-x-2 bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors">
            <Upload className="w-5 h-5" />
            <span>导入流程</span>
          </button>
          <button className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
            <Download className="w-5 h-5" />
            <span>导出流程</span>
          </button>
          <button 
            onClick={() => setShowCreateModal(true)}
            className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-5 h-5" />
            <span>新建流程</span>
          </button>
        </div>
      </div>

      {showFlowEditor ? (
        <div className="space-y-6">
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setShowFlowEditor(false)}
              className="text-blue-600 hover:text-blue-800 transition-colors"
            >
              ← 返回流程列表
            </button>
          </div>
          {renderFlowEditor()}
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-md">
          <div className="p-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-800">流程列表</h3>
          </div>
          <div className="divide-y divide-gray-200">
            {flows.map((flow) => (
              <div key={flow.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h4 className="font-medium text-gray-900 text-lg">{flow.name}</h4>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(flow.status)}`}>
                        {getStatusText(flow.status)}
                      </span>
                    </div>
                    <p className="text-gray-600 mb-3">{flow.description}</p>
                    <div className="flex items-center space-x-6 text-sm text-gray-500">
                      <div className="flex items-center space-x-1">
                        <GitBranch className="w-4 h-4" />
                        <span>{flow.nodes.length} 个节点</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <span>创建者: {flow.creator}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <span>最后修改: {flow.lastModified}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button 
                      onClick={() => {
                        setSelectedFlow(flow);
                        setShowFlowEditor(true);
                      }}
                      className="flex items-center space-x-2 bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm"
                    >
                      <GitBranch className="w-4 h-4" />
                      <span>编辑流程</span>
                    </button>
                    <button className="flex items-center space-x-2 bg-green-600 text-white px-3 py-2 rounded-lg hover:bg-green-700 transition-colors text-sm">
                      <Play className="w-4 h-4" />
                      <span>执行</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 新建流程弹窗 */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold mb-4">新建API流程</h3>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">流程名称</label>
                <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">流程描述</label>
                <textarea className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent" rows={3}></textarea>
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
                  创建并编辑
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};