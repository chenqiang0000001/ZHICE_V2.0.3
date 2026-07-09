import React, { useState, useRef, useEffect } from 'react';
import { 
  Brain, 
  X, 
  Minimize2, 
  Send, 
  Paperclip, 
  Zap, 
  BarChart3, 
  Upload, 
  AlertTriangle, 
  Clock, 
  Shield,
  Settings,
  FileText,
  Globe,
  Monitor,
  GitBranch,
  Play,
  Download,
  Users,
  MessageCircle,
  Sparkles,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { ActiveView } from '../App';

interface Message {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: string;
  actions?: MessageAction[];
  metadata?: any;
}

interface MessageAction {
  id: string;
  label: string;
  type: 'navigate' | 'import' | 'export' | 'execute' | 'create';
  data?: any;
}

interface GlobalAIAssistantProps {
  isOpen: boolean;
  onClose: () => void;
  selectedProject: string | null;
  currentView: ActiveView;
  onViewChange: (view: ActiveView) => void;
  isDarkMode: boolean;
}

export const GlobalAIAssistant: React.FC<GlobalAIAssistantProps> = ({
  isOpen,
  onClose,
  selectedProject,
  currentView,
  onViewChange,
  isDarkMode
}) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'ai',
      content: '您好！我是瑞辉智测AI助手（管理员权限），可以帮助您：\n\n• 🚀 智能生成API/UI测试用例\n• 📊 分析测试报告和趋势\n• ⚡ 批量导入导出数据\n• 🔍 异常诊断和问题定位\n• ⏰ 定时任务管理\n• 👥 权限和成员管理\n• ⚙️ 平台配置优化\n\n有什么需要帮助的吗？',
      timestamp: new Date().toLocaleTimeString(),
      actions: []
    }
  ]);
  
  const [inputValue, setInputValue] = useState('');
  const [isMinimized, setIsMinimized] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [showQuickActions, setShowQuickActions] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const quickActions = [
    { icon: Zap, label: '生成用例', action: () => handleQuickAction('生成用例') },
    { icon: BarChart3, label: '分析报告', action: () => handleQuickAction('分析报告') },
    { icon: Upload, label: '批量导入', action: () => handleQuickAction('批量导入') },
    { icon: AlertTriangle, label: '异常诊断', action: () => handleQuickAction('异常诊断') },
    { icon: Clock, label: '定时任务', action: () => handleQuickAction('定时任务管理') },
    { icon: Shield, label: '权限管理', action: () => handleQuickAction('权限管理') },
    { icon: Settings, label: '平台配置', action: () => handleQuickAction('平台配置') },
  ];

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key === 'A') {
        e.preventDefault();
        if (!isOpen) {
          // 这里应该调用父组件的打开方法
        } else {
          inputRef.current?.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleQuickAction = (action: string) => {
    setInputValue(action);
    handleSend(action);
  };

  const handleSend = (customMessage?: string) => {
    const message = customMessage || inputValue.trim();
    if (!message) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: message,
      timestamp: new Date().toLocaleTimeString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // 模拟AI响应
    setTimeout(() => {
      const aiResponse = generateAIResponse(message);
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const generateAIResponse = (userMessage: string): Message => {
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('生成用例') || lowerMessage.includes('用例生成')) {
      return {
        id: Date.now().toString(),
        type: 'ai',
        content: '我来帮您生成测试用例。请告诉我：\n\n1. 需要为哪个接口/功能生成用例？\n2. 需要生成API用例还是UI用例？\n3. 包含哪些测试场景（正向、异常、边界等）？\n\n我可以根据接口文档、页面录制或您的描述自动生成完整的测试用例。',
        timestamp: new Date().toLocaleTimeString(),
        actions: [
          { id: '1', label: '跳转到API用例管理', type: 'navigate', data: 'api-cases' },
          { id: '2', label: '跳转到UI用例管理', type: 'navigate', data: 'ui-cases' },
          { id: '3', label: '批量生成用例', type: 'create', data: 'batch-generate' }
        ]
      };
    }
    
    if (lowerMessage.includes('分析报告') || lowerMessage.includes('报告分析')) {
      return {
        id: Date.now().toString(),
        type: 'ai',
        content: '📊 **测试报告分析结果**\n\n**本周测试概况：**\n• 总执行用例：1,247个\n• 通过率：94.2% (↑2.1%)\n• 平均执行时间：3.2分钟\n• 失败用例：72个\n\n**主要问题：**\n1. 🔴 商品查询接口失败率较高（15.6%）\n2. 🟡 用户登录UI测试偶发超时\n3. 🟠 支付流程在高并发下响应慢\n\n**建议优化：**\n• 增加商品查询接口的异常处理\n• 优化登录页面元素定位策略\n• 配置支付接口性能测试',
        timestamp: new Date().toLocaleTimeString(),
        actions: [
          { id: '1', label: '查看详细报告', type: 'navigate', data: 'api-execution' },
          { id: '2', label: '导出分析报告', type: 'export', data: 'analysis-report' },
          { id: '3', label: '推送到钉钉', type: 'execute', data: 'push-dingtalk' }
        ]
      };
    }
    
    if (lowerMessage.includes('批量导入') || lowerMessage.includes('导入')) {
      return {
        id: Date.now().toString(),
        type: 'ai',
        content: '📥 **批量导入功能**\n\n我可以帮您批量导入：\n\n**API自动化：**\n• 接口定义（支持Swagger/Postman格式）\n• 测试用例（Excel模板）\n• 断言配置\n\n**UI自动化：**\n• 页面元素定义\n• UI测试用例\n• 操作步骤\n\n**智能识别：**\n• 自动解析Excel格式\n• 智能归类和分组\n• 重复数据检测\n• 格式错误提示',
        timestamp: new Date().toLocaleTimeString(),
        actions: [
          { id: '1', label: 'API Excel导入', type: 'navigate', data: 'api-excel' },
          { id: '2', label: 'UI Excel导入', type: 'navigate', data: 'ui-excel' },
          { id: '3', label: '下载导入模板', type: 'export', data: 'import-template' }
        ]
      };
    }
    
    if (lowerMessage.includes('定时任务') || lowerMessage.includes('任务管理')) {
      return {
        id: Date.now().toString(),
        type: 'ai',
        content: '⏰ **定时任务管理**\n\n**当前任务状态：**\n• 运行中：3个\n• 已暂停：1个\n• 异常：0个\n\n**最近执行：**\n• API回归测试 - 每日02:00 ✅\n• UI端到端测试 - 每周一06:00 ✅\n• 性能监控测试 - 每小时 ⏸️\n\n我可以帮您：\n• 创建新的定时任务\n• 修改执行周期\n• 分析任务执行历史\n• 设置失败告警',
        timestamp: new Date().toLocaleTimeString(),
        actions: [
          { id: '1', label: '查看定时任务', type: 'navigate', data: 'scheduled' },
          { id: '2', label: '创建新任务', type: 'create', data: 'new-task' },
          { id: '3', label: '任务执行报告', type: 'export', data: 'task-report' }
        ]
      };
    }
    
    if (lowerMessage.includes('权限') || lowerMessage.includes('成员')) {
      return {
        id: Date.now().toString(),
        type: 'ai',
        content: '👥 **权限与成员管理**\n\n**当前团队：**\n• 管理员：2人\n• 编辑者：5人\n• 普通用户：12人\n\n**权限分配：**\n• API模块：所有成员可访问\n• UI模块：编辑者及以上\n• 系统配置：仅管理员\n• 定时任务：编辑者及以上\n\n**最近操作：**\n• 张三被分配为编辑者权限\n• 李四加入项目组\n• 王五权限变更为普通用户',
        timestamp: new Date().toLocaleTimeString(),
        actions: [
          { id: '1', label: '成员管理', type: 'navigate', data: 'users' },
          { id: '2', label: '邀请新成员', type: 'create', data: 'invite-user' },
          { id: '3', label: '权限配置', type: 'navigate', data: 'permissions' }
        ]
      };
    }

    // 默认响应
    return {
      id: Date.now().toString(),
      type: 'ai',
      content: `我理解您想了解"${userMessage}"相关的内容。作为管理员AI助手，我可以帮您：\n\n• 🔍 分析和诊断问题\n• 🚀 自动化操作和配置\n• 📊 生成报告和统计\n• ⚡ 批量处理数据\n• 🎯 优化测试策略\n\n请告诉我更具体的需求，我会为您提供详细的解决方案。`,
      timestamp: new Date().toLocaleTimeString(),
      actions: [
        { id: '1', label: '查看帮助文档', type: 'navigate', data: 'help' },
        { id: '2', label: '联系技术支持', type: 'execute', data: 'contact-support' }
      ]
    };
  };

  const handleActionClick = (action: MessageAction) => {
    switch (action.type) {
      case 'navigate':
        onViewChange(action.data as ActiveView);
        break;
      case 'export':
        // 处理导出操作
        console.log('Export:', action.data);
        break;
      case 'execute':
        // 处理执行操作
        console.log('Execute:', action.data);
        break;
      case 'create':
        // 处理创建操作
        console.log('Create:', action.data);
        break;
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!isOpen) return null;

  return (
    <div className={`fixed right-0 top-0 h-full w-96 ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-l shadow-2xl z-50 flex flex-col transition-transform duration-300 ${isMinimized ? 'translate-x-80' : 'translate-x-0'}`}>
      {/* 头部 */}
      <div className={`p-4 border-b ${isDarkMode ? 'border-gray-700' : 'border-gray-200'} flex items-center justify-between`}>
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center">
            <Brain className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>管理员AI助手</h3>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>在线</span>
              <Shield className="w-3 h-3 text-red-500" title="管理员权限" />
            </div>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className={`p-2 rounded-lg transition-colors ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}
          >
            <Minimize2 className={`w-4 h-4 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`} />
          </button>
          <button
            onClick={onClose}
            className={`p-2 rounded-lg transition-colors ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}
          >
            <X className={`w-4 h-4 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`} />
          </button>
        </div>
      </div>

      {!isMinimized && (
        <>
          {/* 快捷功能区 */}
          <div className={`p-4 border-b ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
            <div className="flex items-center justify-between mb-3">
              <span className={`text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>快捷功能</span>
              <button
                onClick={() => setShowQuickActions(!showQuickActions)}
                className={`p-1 rounded transition-colors ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}
              >
                {showQuickActions ? (
                  <ChevronUp className={`w-4 h-4 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`} />
                ) : (
                  <ChevronDown className={`w-4 h-4 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`} />
                )}
              </button>
            </div>
            {showQuickActions && (
              <div className="grid grid-cols-2 gap-2">
                {quickActions.map((action, index) => (
                  <button
                    key={index}
                    onClick={action.action}
                    className={`flex items-center space-x-2 p-2 rounded-lg transition-colors text-sm ${
                      isDarkMode 
                        ? 'hover:bg-gray-700 text-gray-300' 
                        : 'hover:bg-gray-100 text-gray-700'
                    }`}
                  >
                    <action.icon className="w-4 h-4" />
                    <span>{action.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* 对话区 */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] ${message.type === 'user' ? 'order-2' : 'order-1'}`}>
                  {message.type === 'ai' && (
                    <div className="flex items-center space-x-2 mb-2">
                      <div className="w-6 h-6 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center">
                        <Brain className="w-3 h-3 text-white" />
                      </div>
                      <span className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        AI助手 • {message.timestamp}
                      </span>
                    </div>
                  )}
                  <div className={`p-3 rounded-lg ${
                    message.type === 'user'
                      ? 'bg-blue-600 text-white'
                      : isDarkMode
                        ? 'bg-gray-700 text-gray-100'
                        : 'bg-gray-100 text-gray-800'
                  }`}>
                    <div className="whitespace-pre-line text-sm">{message.content}</div>
                  </div>
                  {message.type === 'user' && (
                    <div className="text-right mt-1">
                      <span className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        {message.timestamp}
                      </span>
                    </div>
                  )}
                  {message.actions && message.actions.length > 0 && (
                    <div className="mt-3 space-y-2">
                      {message.actions.map((action) => (
                        <button
                          key={action.id}
                          onClick={() => handleActionClick(action)}
                          className={`w-full text-left p-2 rounded-lg border transition-colors text-sm ${
                            isDarkMode
                              ? 'border-gray-600 hover:bg-gray-700 text-gray-300'
                              : 'border-gray-300 hover:bg-gray-50 text-gray-700'
                          }`}
                        >
                          {action.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start">
                <div className="flex items-center space-x-2 mb-2">
                  <div className="w-6 h-6 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center">
                    <Brain className="w-3 h-3 text-white" />
                  </div>
                  <span className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    AI助手正在思考...
                  </span>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* 输入区 */}
          <div className={`p-4 border-t ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
            <div className="flex items-end space-x-2">
              <div className="flex-1">
                <textarea
                  ref={inputRef}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="输入您的问题或需求..."
                  className={`w-full px-3 py-2 border rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    isDarkMode
                      ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                      : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                  }`}
                  rows={2}
                />
              </div>
              <button
                onClick={() => handleSend()}
                disabled={!inputValue.trim()}
                className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
            <div className="flex items-center justify-between mt-2">
              <div className="flex items-center space-x-2">
                <button className={`p-1 rounded transition-colors ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}>
                  <Paperclip className={`w-4 h-4 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`} />
                </button>
                <button className={`p-1 rounded transition-colors ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}>
                  <Sparkles className={`w-4 h-4 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`} />
                </button>
              </div>
              <span className={`text-xs ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                Ctrl+Shift+A 快速唤起
              </span>
            </div>
          </div>
        </>
      )}
    </div>
  );
};