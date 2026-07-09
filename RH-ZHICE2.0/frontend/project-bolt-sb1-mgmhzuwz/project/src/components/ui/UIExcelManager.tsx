import React, { useState } from 'react';
import { FileSpreadsheet, Upload, Download, Monitor, CheckCircle, AlertTriangle, Eye, Trash2 } from 'lucide-react';

interface UIExcelImportRecord {
  id: string;
  fileName: string;
  uploadTime: string;
  status: 'success' | 'warning' | 'error';
  totalRows: number;
  successRows: number;
  errorRows: number;
  type: 'element' | 'case';
  message: string;
}

interface UIExcelManagerProps {
  selectedProject: string | null;
}

export const UIExcelManager: React.FC<UIExcelManagerProps> = ({ selectedProject }) => {
  const [importRecords] = useState<UIExcelImportRecord[]>([
    {
      id: '1',
      fileName: 'UI元素定义_登录页面.xlsx',
      uploadTime: '2025-01-20 10:30:15',
      status: 'success',
      totalRows: 15,
      successRows: 15,
      errorRows: 0,
      type: 'element',
      message: '成功导入15个UI元素'
    },
    {
      id: '2',
      fileName: '用户操作流程测试用例.xlsx',
      uploadTime: '2025-01-20 09:15:30',
      status: 'warning',
      totalRows: 12,
      successRows: 10,
      errorRows: 2,
      type: 'case',
      message: '导入10个用例，2个用例步骤格式错误'
    },
    {
      id: '3',
      fileName: '商品页面元素库.xlsx',
      uploadTime: '2025-01-19 16:45:20',
      status: 'error',
      totalRows: 8,
      successRows: 0,
      errorRows: 8,
      type: 'element',
      message: '定位表达式格式不正确，请检查模板'
    }
  ]);

  const [showImportModal, setShowImportModal] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [importType, setImportType] = useState<'element' | 'case'>('element');

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success': return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'warning': return <AlertTriangle className="w-5 h-5 text-yellow-600" />;
      case 'error': return <AlertTriangle className="w-5 h-5 text-red-600" />;
      default: return <Monitor className="w-5 h-5 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success': return 'bg-green-100 text-green-800';
      case 'warning': return 'bg-yellow-100 text-yellow-800';
      case 'error': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'success': return '成功';
      case 'warning': return '警告';
      case 'error': return '失败';
      default: return '未知';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'element': return 'bg-blue-100 text-blue-800';
      case 'case': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeText = (type: string) => {
    switch (type) {
      case 'element': return 'UI元素';
      case 'case': return '测试用例';
      default: return '未知';
    }
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  if (!selectedProject) {
    return (
      <div className="p-6 flex items-center justify-center h-full">
        <div className="text-center">
          <FileSpreadsheet className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-600 mb-2">请选择项目</h3>
          <p className="text-gray-500">请先从项目管理中选择一个项目来管理UI Excel导入导出</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">UI Excel导入/导出</h2>
          <p className="text-gray-600 mt-1">批量导入导出UI元素和测试用例</p>
        </div>
        <div className="flex space-x-3">
          <button 
            onClick={() => setShowExportModal(true)}
            className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
          >
            <Download className="w-5 h-5" />
            <span>导出Excel</span>
          </button>
          <button 
            onClick={() => setShowImportModal(true)}
            className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Upload className="w-5 h-5" />
            <span>导入Excel</span>
          </button>
        </div>
      </div>

      {/* 快速操作卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Monitor className="w-6 h-6 text-blue-600" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-800">UI元素导入</h3>
              <p className="text-gray-600 text-sm">批量导入页面元素定位信息</p>
            </div>
            <div className="flex space-x-2">
              <button className="text-blue-600 hover:text-blue-800 text-sm">下载模板</button>
              <button 
                onClick={() => {
                  setImportType('element');
                  setShowImportModal(true);
                }}
                className="bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm"
              >
                导入
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <FileSpreadsheet className="w-6 h-6 text-green-600" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-800">测试用例导入</h3>
              <p className="text-gray-600 text-sm">批量导入UI测试用例和步骤</p>
            </div>
            <div className="flex space-x-2">
              <button className="text-green-600 hover:text-green-800 text-sm">下载模板</button>
              <button 
                onClick={() => {
                  setImportType('case');
                  setShowImportModal(true);
                }}
                className="bg-green-600 text-white px-3 py-2 rounded-lg hover:bg-green-700 transition-colors text-sm"
              >
                导入
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 导入历史记录 */}
      <div className="bg-white rounded-lg shadow-md">
        <div className="p-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-800">导入历史记录</h3>
        </div>
        <div className="divide-y divide-gray-200">
          {importRecords.map((record) => (
            <div key={record.id} className="p-6 hover:bg-gray-50 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  {getStatusIcon(record.status)}
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h4 className="font-medium text-gray-900">{record.fileName}</h4>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(record.type)}`}>
                        {getTypeText(record.type)}
                      </span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(record.status)}`}>
                        {getStatusText(record.status)}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{record.message}</p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500">上传时间:</span>
                        <span className="ml-1 font-medium">{record.uploadTime}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">总行数:</span>
                        <span className="ml-1 font-medium">{record.totalRows}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">成功:</span>
                        <span className="ml-1 font-medium text-green-600">{record.successRows}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">失败:</span>
                        <span className="ml-1 font-medium text-red-600">{record.errorRows}</span>
                      </div>
                    </div>
                    {record.status !== 'success' && (
                      <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            record.status === 'warning' ? 'bg-yellow-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${(record.errorRows / record.totalRows) * 100}%` }}
                        ></div>
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button className="flex items-center space-x-2 text-blue-600 hover:text-blue-800 px-3 py-2 rounded-lg hover:bg-blue-50 transition-colors text-sm">
                    <Eye className="w-4 h-4" />
                    <span>查看详情</span>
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
      </div>

      {/* 导入弹窗 */}
      {showImportModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl">
            <h3 className="text-lg font-semibold mb-4">
              导入{importType === 'element' ? 'UI元素' : '测试用例'}
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">选择Excel文件</label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <input
                    type="file"
                    accept=".xlsx,.xls"
                    onChange={handleFileSelect}
                    className="hidden"
                    id="file-upload"
                  />
                  <label htmlFor="file-upload" className="cursor-pointer">
                    <FileSpreadsheet className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">点击选择Excel文件或拖拽文件到此处</p>
                    <p className="text-sm text-gray-500 mt-1">支持 .xlsx 和 .xls 格式</p>
                  </label>
                  {selectedFile && (
                    <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                      <p className="text-sm font-medium text-blue-800">已选择文件: {selectedFile.name}</p>
                      <p className="text-xs text-blue-600">大小: {(selectedFile.size / 1024).toFixed(2)} KB</p>
                    </div>
                  )}
                </div>
              </div>
              <div className="flex items-center justify-between">
                <button className="text-blue-600 hover:text-blue-800 text-sm">
                  下载{importType === 'element' ? 'UI元素' : '测试用例'}模板
                </button>
                <div className="text-sm text-gray-500">
                  <span>
                    {importType === 'element' 
                      ? '支持格式: 元素名称、页面、定位方式、定位表达式、描述' 
                      : '支持格式: 用例名称、步骤、操作类型、目标元素、输入值、断言'
                    }
                  </span>
                </div>
              </div>
              {selectedFile && (
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-medium text-gray-800 mb-2">预览导入内容</h4>
                  <div className="text-sm text-gray-600">
                    <p>• 检测到 {Math.floor(Math.random() * 15) + 5} 行数据</p>
                    <p>• 格式验证通过</p>
                    <p>• 预计导入 {Math.floor(Math.random() * 12) + 3} 个{importType === 'element' ? '元素' : '用例'}</p>
                  </div>
                </div>
              )}
            </div>
            <div className="flex justify-end space-x-3 mt-6">
              <button 
                onClick={() => {
                  setShowImportModal(false);
                  setSelectedFile(null);
                }}
                className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
              >
                取消
              </button>
              <button 
                disabled={!selectedFile}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                确认导入
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 导出弹窗 */}
      {showExportModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold mb-4">导出Excel</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">导出类型</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option value="element">UI元素</option>
                  <option value="case">测试用例</option>
                  <option value="both">元素和用例</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">导出范围</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option value="all">全部数据</option>
                  <option value="selected">选中的页面</option>
                  <option value="recent">最近修改</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">文件格式</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option value="xlsx">Excel (.xlsx)</option>
                  <option value="csv">CSV (.csv)</option>
                </select>
              </div>
            </div>
            <div className="flex justify-end space-x-3 mt-6">
              <button 
                onClick={() => setShowExportModal(false)}
                className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
              >
                取消
              </button>
              <button className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors">
                开始导出
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};