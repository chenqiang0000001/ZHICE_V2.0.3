import React, { useState } from 'react';
import { Plus, Folder, FolderOpen, Edit, Trash2, Users, Calendar, Activity } from 'lucide-react';

interface Project {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'completed';
  members: number;
  lastModified: string;
  testCases: number;
  passRate: number;
}

interface ProjectManagerProps {
  onProjectSelect: (projectId: string) => void;
  selectedProject: string | null;
}

export const ProjectManager: React.FC<ProjectManagerProps> = ({ onProjectSelect, selectedProject }) => {
  const [projects] = useState<Project[]>([
    {
      id: '1',
      name: '电商平台API测试',
      description: '电商平台核心API接口自动化测试项目',
      status: 'active',
      members: 8,
      lastModified: '2025-01-20',
      testCases: 156,
      passRate: 94.2
    },
    {
      id: '2',
      name: '用户认证系统',
      description: '用户登录、注册、权限验证相关测试',
      status: 'active',
      members: 5,
      lastModified: '2025-01-19',
      testCases: 89,
      passRate: 98.8
    },
    {
      id: '3',
      name: '支付系统集成',
      description: '第三方支付接口集成测试',
      status: 'completed',
      members: 3,
      lastModified: '2025-01-18',
      testCases: 67,
      passRate: 96.3
    }
  ]);

  const [showCreateModal, setShowCreateModal] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'inactive': return 'bg-gray-100 text-gray-800';
      case 'completed': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active': return '进行中';
      case 'inactive': return '已暂停';
      case 'completed': return '已完成';
      default: return '未知';
    }
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">项目管理</h2>
          <p className="text-gray-600 mt-1">管理和监控所有测试项目</p>
        </div>
        <button 
          onClick={() => setShowCreateModal(true)}
          className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-5 h-5" />
          <span>创建项目</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <div 
            key={project.id}
            className={`bg-white rounded-lg shadow-md border-2 transition-all duration-200 hover:shadow-lg cursor-pointer ${
              selectedProject === project.id ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
            }`}
            onClick={() => onProjectSelect(project.id)}
          >
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  {selectedProject === project.id ? (
                    <FolderOpen className="w-8 h-8 text-blue-600" />
                  ) : (
                    <Folder className="w-8 h-8 text-gray-500" />
                  )}
                  <div>
                    <h3 className="font-semibold text-gray-800 text-lg">{project.name}</h3>
                    <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
                      {getStatusText(project.status)}
                    </span>
                  </div>
                </div>
                <div className="flex space-x-1">
                  <button className="p-1 text-gray-400 hover:text-gray-600 transition-colors">
                    <Edit className="w-4 h-4" />
                  </button>
                  <button className="p-1 text-gray-400 hover:text-blue-600 transition-colors" title="成员管理">
                    <Users className="w-4 h-4" />
                  </button>
                  <button className="p-1 text-gray-400 hover:text-red-600 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              <p className="text-gray-600 text-sm mb-4 line-clamp-2">{project.description}</p>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-2 text-gray-600">
                    <Users className="w-4 h-4" />
                    <span>{project.members} 成员</span>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-600">
                    <Calendar className="w-4 h-4" />
                    <span>{project.lastModified}</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-2 text-gray-600">
                    <Activity className="w-4 h-4" />
                    <span>{project.testCases} 用例</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-gray-600">通过率:</span>
                    <span className={`font-semibold ${project.passRate >= 95 ? 'text-green-600' : project.passRate >= 80 ? 'text-yellow-600' : 'text-red-600'}`}>
                      {project.passRate}%
                    </span>
                  </div>
                </div>
                
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full transition-all duration-300 ${
                      project.passRate >= 95 ? 'bg-green-500' : project.passRate >= 80 ? 'bg-yellow-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${project.passRate}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold mb-4">创建新项目</h3>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">项目名称</label>
                <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">项目描述</label>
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
                  创建
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};