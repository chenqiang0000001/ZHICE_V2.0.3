import React, { useState } from 'react';
import { Brain, MessageCircle, Zap, TrendingUp, AlertTriangle, Lightbulb, Send, Sparkles } from 'lucide-react';

interface AIInsight {
  id: string;
  type: 'suggestion' | 'prediction' | 'analysis' | 'warning';
  title: string;
  description: string;
  confidence: number;
  timestamp: string;
}

interface AIAssistantProps {
  selectedProject: string | null;
}

export const AIAssistant: React.FC<AIAssistantProps> = ({ selectedProject }) => {
  const [insights] = useState<AIInsight[]>([
    {
      id: '1',
      type: 'suggestion',
      title: '建议优化用户认证测试用例',
      description: '基于历史数据分析，用户认证相关用例失败率较高，建议增加边界条件测试和异常处理验证。',
      confidence: 92,
      timestamp: '2025-01-20 10:30'
    },
    {
      id: '2',
      type: 'prediction',
      title: '预测支付接口可能存在性能问题',
      description: '通过响应时间趋势分析，支付接口的平均响应时间在持续上升，建议进行性能测试。',
      confidence: 85,
      timestamp: '2025-01-20 09:15'
    },
    {
      id: '3',
      type: 'analysis',
      title: '测试覆盖率分析结果',
      description: '当前项目的API测试覆盖率为78.5%，建议重点关注订单管理和库存管理模块的测试用例补充。',
      confidence: 96,
      timestamp: '2025-01-20 08:45'
    },
    {
      id: '4',
      type: 'warning',
      title: '检测到潜在的数据一致性问题',
      description: '在多个测试执行中发现数据状态不一致，建议检查数据清理和事务处理逻辑。',
      confidence: 88,
      timestamp: '2025-01-19 16:20'
    }
  ]);

  const [chatMessages, setChatMessages] = useState([
    { id: '1', sender: 'ai', content: '您好！我是瑞辉智测AI助手，可以帮助您分析测试结果、生成测试用例、优化测试策略。有什么需要帮助的吗？' },
    { id: '2', sender: 'user', content: '帮我分析一下最近的测试失败原因' },
    { id: '3', sender: 'ai', content: '根据最近的测试数据分析，主要失败原因如下：\n1. 网络超时问题（占35%）\n2. 数据格式验证失败（占28%）\n3. 第三方接口响应异常（占22%）\n4. 环境配置问题（占15%）\n\n建议优先处理网络稳定性和数据验证逻辑。' }
  ]);

  const [inputMessage, setInputMessage] = useState('');

  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'suggestion': return <Lightbulb className="w-5 h-5 text-yellow-600" />;
      case 'prediction': return <TrendingUp className="w-5 h-5 text-blue-600" />;
      case 'analysis': return <Brain className="w-5 h-5 text-purple-600" />;
      case 'warning': return <AlertTriangle className="w-5 h-5 text-red-600" />;
      default: return <Brain className="w-5 h-5 text-gray-600" />;
    }
  };

  const getInsightColor = (type: string) => {
    switch (type) {
      case 'suggestion': return 'bg-yellow-100 border-yellow-200';
      case 'prediction': return 'bg-blue-100 border-blue-200';
      case 'analysis': return 'bg-purple-100 border-purple-200';
      case 'warning': return 'bg-red-100 border-red-200';
      default: return 'bg-gray-100 border-gray-200';
    }
  };

  const getInsightTitle = (type: string) => {
    switch (type) {
      case 'suggestion': return '优化建议';
      case 'prediction': return '预测分析';
      case 'analysis': return '数据分析';
      case 'warning': return '风险警告';
      default: return '智能洞察';
    }
  };

  const handleSendMessage = () => {
    if (inputMessage.trim()) {
      setChatMessages([...chatMessages, { id: Date.now().toString(), sender: 'user', content: inputMessage }]);
      setInputMessage('');
      
      // 模拟AI回复
      setTimeout(() => {
        setChatMessages(prev => [...prev, { 
          id: Date.now().toString(), 
          sender: 'ai', 
          content: '正在分析您的问题，请稍候...' 
        }]);
      }, 1000);
    }
  };

  if (!selectedProject) {
    return (
      <div className="p-6 flex items-center justify-center h-full">
        <div className="text-center">
          <Brain className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-600 mb-2">AI助手专用页面</h3>
          <p className="text-gray-500">您可以通过右上角的AI助手按钮或右下角悬浮按钮随时访问AI助手功能</p>
          <div className="mt-4 p-4 bg-blue-50 rounded-lg">
            <p className="text-blue-800 text-sm">
              💡 提示：AI助手现在支持全局访问，无需选择项目即可使用所有功能
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">AI智能助手</h2>
          <p className="text-gray-600 mt-1">智能分析、预测和优化测试流程</p>
        </div>
        <div className="flex space-x-3">
          <button className="flex items-center space-x-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors">
            <Zap className="w-5 h-5" />
            <span>生成测试用例</span>
          </button>
          <button className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            <Sparkles className="w-5 h-5" />
            <span>智能分析</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-md">
            <div className="p-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-800 flex items-center space-x-2">
                <MessageCircle className="w-5 h-5 text-blue-600" />
                <span>智能对话</span>
              </h3>
            </div>
            <div className="h-96 overflow-y-auto p-4 space-y-4">
              {chatMessages.map((message) => (
                <div key={message.id} className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                    message.sender === 'user' 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    <p className="text-sm whitespace-pre-line">{message.content}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="p-4 border-t border-gray-200">
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="向AI助手提问..."
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <button 
                  onClick={handleSendMessage}
                  className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-md">
            <div className="p-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-800">AI功能</h3>
            </div>
            <div className="p-4 space-y-3">
              <button className="w-full flex items-center space-x-3 p-3 text-left rounded-lg hover:bg-gray-50 transition-colors">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Brain className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">智能用例生成</p>
                  <p className="text-sm text-gray-600">基于接口文档生成测试用例</p>
                </div>
              </button>
              <button className="w-full flex items-center space-x-3 p-3 text-left rounded-lg hover:bg-gray-50 transition-colors">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">结果预测</p>
                  <p className="text-sm text-gray-600">预测测试结果和潜在问题</p>
                </div>
              </button>
              <button className="w-full flex items-center space-x-3 p-3 text-left rounded-lg hover:bg-gray-50 transition-colors">
                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Zap className="w-4 h-4 text-purple-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">自动修复</p>
                  <p className="text-sm text-gray-600">自动修复常见测试问题</p>
                </div>
              </button>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md">
            <div className="p-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-800">智能洞察</h3>
            </div>
            <div className="p-4 space-y-4">
              {insights.map((insight) => (
                <div key={insight.id} className={`p-3 rounded-lg border ${getInsightColor(insight.type)}`}>
                  <div className="flex items-start space-x-3">
                    {getInsightIcon(insight.type)}
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="text-xs font-medium text-gray-600">{getInsightTitle(insight.type)}</span>
                        <span className="text-xs text-gray-500">{insight.confidence}%</span>
                      </div>
                      <h4 className="font-medium text-gray-900 text-sm mb-1">{insight.title}</h4>
                      <p className="text-xs text-gray-700">{insight.description}</p>
                      <p className="text-xs text-gray-500 mt-2">{insight.timestamp}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};