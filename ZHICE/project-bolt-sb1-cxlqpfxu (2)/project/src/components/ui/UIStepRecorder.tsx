import React, { useState } from 'react';
import { Video, Play, Pause, Square, RotateCcw, Save, Download, Settings, MousePointer, Keyboard, Eye } from 'lucide-react';

interface RecordedStep {
  id: string;
  timestamp: string;
  action: 'click' | 'input' | 'select' | 'scroll' | 'hover';
  element: string;
  value?: string;
  screenshot?: string;
  xpath: string;
  description: string;
}

interface UIStepRecorderProps {
  selectedProject: string | null;
}

export const UIStepRecorder: React.FC<UIStepRecorderProps> = ({ selectedProject }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [recordedSteps, setRecordedSteps] = useState<RecordedStep[]>([
    {
      id: '1',
      timestamp: '00:00:02',
      action: 'click',
      element: '登录按钮',
      xpath: '//button[@id="login-btn"]',
      description: '点击登录按钮',
      screenshot: 'screenshot1.png'
    },
    {
      id: '2',
      timestamp: '00:00:05',
      action: 'input',
      element: '用户名输入框',
      value: 'testuser',
      xpath: '//input[@id="username"]',
      description: '输入用户名',
      screenshot: 'screenshot2.png'
    },
    {
      id: '3',
      timestamp: '00:00:08',
      action: 'input',
      element: '密码输入框',
      value: 'password123',
      xpath: '//input[@id="password"]',
      description: '输入密码',
      screenshot: 'screenshot3.png'
    }
  ]);

  const [selectedUrl, setSelectedUrl] = useState('https://example.com/login');
  const [recordingSettings, setRecordingSettings] = useState({
    captureScreenshots: true,
    autoGenerateAssertions: true,
    recordMouseMovements: false,
    recordScrollEvents: true
  });

  const getActionIcon = (action: string) => {
    switch (action) {
      case 'click': return <MousePointer className="w-4 h-4 text-blue-600" />;
      case 'input': return <Keyboard className="w-4 h-4 text-green-600" />;
      case 'select': return <Eye className="w-4 h-4 text-purple-600" />;
      case 'scroll': return <RotateCcw className="w-4 h-4 text-yellow-600" />;
      case 'hover': return <MousePointer className="w-4 h-4 text-gray-600" />;
      default: return <MousePointer className="w-4 h-4 text-gray-600" />;
    }
  };

  const getActionColor = (action: string) => {
    switch (action) {
      case 'click': return 'bg-blue-100 text-blue-800';
      case 'input': return 'bg-green-100 text-green-800';
      case 'select': return 'bg-purple-100 text-purple-800';
      case 'scroll': return 'bg-yellow-100 text-yellow-800';
      case 'hover': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleStartRecording = () => {
    setIsRecording(true);
    setIsPaused(false);
    // 这里会启动浏览器录制
  };

  const handlePauseRecording = () => {
    setIsPaused(!isPaused);
  };

  const handleStopRecording = () => {
    setIsRecording(false);
    setIsPaused(false);
  };

  const handleClearSteps = () => {
    setRecordedSteps([]);
  };

  if (!selectedProject) {
    return (
      <div className="p-6 flex items-center justify-center h-full">
        <div className="text-center">
          <Video className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-600 mb-2">请选择项目</h3>
          <p className="text-gray-500">请先从项目管理中选择一个项目来使用步骤录制</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">UI步骤录制</h2>
          <p className="text-gray-600 mt-1">自动录制用户操作生成测试步骤</p>
        </div>
        <div className="flex space-x-3">
          <button className="flex items-center space-x-2 bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors">
            <Settings className="w-5 h-5" />
            <span>录制设置</span>
          </button>
          <button className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
            <Download className="w-5 h-5" />
            <span>导出步骤</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 左侧录制控制 */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">录制控制</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">目标URL</label>
                <input
                  type="url"
                  value={selectedUrl}
                  onChange={(e) => setSelectedUrl(e.target.value)}
                  placeholder="https://example.com"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              <div className="flex space-x-2">
                {!isRecording ? (
                  <button 
                    onClick={handleStartRecording}
                    className="flex-1 flex items-center justify-center space-x-2 bg-red-600 text-white px-4 py-3 rounded-lg hover:bg-red-700 transition-colors"
                  >
                    <Video className="w-5 h-5" />
                    <span>开始录制</span>
                  </button>
                ) : (
                  <>
                    <button 
                      onClick={handlePauseRecording}
                      className="flex-1 flex items-center justify-center space-x-2 bg-yellow-600 text-white px-4 py-3 rounded-lg hover:bg-yellow-700 transition-colors"
                    >
                      {isPaused ? <Play className="w-5 h-5" /> : <Pause className="w-5 h-5" />}
                      <span>{isPaused ? '继续' : '暂停'}</span>
                    </button>
                    <button 
                      onClick={handleStopRecording}
                      className="flex-1 flex items-center justify-center space-x-2 bg-gray-600 text-white px-4 py-3 rounded-lg hover:bg-gray-700 transition-colors"
                    >
                      <Square className="w-5 h-5" />
                      <span>停止</span>
                    </button>
                  </>
                )}
              </div>

              {isRecording && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                    <span className="text-red-800 font-medium">
                      {isPaused ? '录制已暂停' : '正在录制中...'}
                    </span>
                  </div>
                  <p className="text-red-600 text-sm mt-1">
                    录制时长: 00:02:15
                  </p>
                </div>
              )}

              <button 
                onClick={handleClearSteps}
                className="w-full flex items-center justify-center space-x-2 text-red-600 hover:text-red-800 px-4 py-2 rounded-lg hover:bg-red-50 transition-colors"
              >
                <RotateCcw className="w-5 h-5" />
                <span>清空步骤</span>
              </button>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">录制设置</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">截图捕获</span>
                <input
                  type="checkbox"
                  checked={recordingSettings.captureScreenshots}
                  onChange={(e) => setRecordingSettings(prev => ({
                    ...prev,
                    captureScreenshots: e.target.checked
                  }))}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">自动生成断言</span>
                <input
                  type="checkbox"
                  checked={recordingSettings.autoGenerateAssertions}
                  onChange={(e) => setRecordingSettings(prev => ({
                    ...prev,
                    autoGenerateAssertions: e.target.checked
                  }))}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">记录鼠标移动</span>
                <input
                  type="checkbox"
                  checked={recordingSettings.recordMouseMovements}
                  onChange={(e) => setRecordingSettings(prev => ({
                    ...prev,
                    recordMouseMovements: e.target.checked
                  }))}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">记录滚动事件</span>
                <input
                  type="checkbox"
                  checked={recordingSettings.recordScrollEvents}
                  onChange={(e) => setRecordingSettings(prev => ({
                    ...prev,
                    recordScrollEvents: e.target.checked
                  }))}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 右侧步骤列表 */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-md">
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-800">录制步骤</h3>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-600">共 {recordedSteps.length} 个步骤</span>
                  <button className="flex items-center space-x-2 bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm">
                    <Save className="w-4 h-4" />
                    <span>保存为用例</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="divide-y divide-gray-200 max-h-96 overflow-y-auto">
              {recordedSteps.length === 0 ? (
                <div className="p-8 text-center">
                  <Video className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-600 mb-2">暂无录制步骤</h3>
                  <p className="text-gray-500">点击"开始录制"按钮开始录制用户操作</p>
                </div>
              ) : (
                recordedSteps.map((step, index) => (
                  <div key={step.id} className="p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start space-x-4">
                      <div className="flex items-center space-x-3">
                        <span className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-medium">
                          {index + 1}
                        </span>
                        {getActionIcon(step.action)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getActionColor(step.action)}`}>
                            {step.action.toUpperCase()}
                          </span>
                          <span className="text-sm font-medium text-gray-900">{step.element}</span>
                          <span className="text-xs text-gray-500">{step.timestamp}</span>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{step.description}</p>
                        {step.value && (
                          <div className="text-sm text-gray-700 mb-2">
                            <span className="font-medium">输入值: </span>
                            <code className="bg-gray-100 px-2 py-1 rounded text-xs">{step.value}</code>
                          </div>
                        )}
                        <div className="text-xs text-gray-500">
                          <span className="font-medium">XPath: </span>
                          <code className="bg-gray-100 px-2 py-1 rounded">{step.xpath}</code>
                        </div>
                        {step.screenshot && (
                          <div className="mt-2">
                            <div className="w-32 h-20 bg-gray-200 rounded border flex items-center justify-center">
                              <Eye className="w-6 h-6 text-gray-400" />
                            </div>
                          </div>
                        )}
                      </div>
                      <div className="flex items-center space-x-2">
                        <button className="text-blue-600 hover:text-blue-800 transition-colors">
                          <Settings className="w-4 h-4" />
                        </button>
                        <button className="text-red-600 hover:text-red-800 transition-colors">
                          <RotateCcw className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};