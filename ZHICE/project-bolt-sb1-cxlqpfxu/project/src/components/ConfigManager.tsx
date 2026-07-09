import React, { useState } from 'react';
import { Settings, Database, Mail, MessageSquare, Server, Shield, Save, RefreshCw } from 'lucide-react';

interface ConfigSection {
  id: string;
  name: string;
  icon: React.ReactNode;
  description: string;
}

export const ConfigManager: React.FC = () => {
  const [activeSection, setActiveSection] = useState('database');
  const [configs, setConfigs] = useState({
    database: {
      host: 'localhost',
      port: '1433',
      database: 'ruihui_test',
      username: 'sa',
      password: '******',
      connectionTimeout: '30',
      commandTimeout: '60'
    },
    email: {
      smtpHost: 'smtp.ruihui.com',
      smtpPort: '587',
      username: 'noreply@ruihui.com',
      password: '******',
      fromAddress: 'noreply@ruihui.com',
      fromName: '瑞辉智测平台',
      enableSSL: true
    },
    dingtalk: {
      webhook: 'https://oapi.dingtalk.com/robot/send?access_token=******',
      secret: '******',
      enableNotification: true,
      notifyOnFailure: true,
      notifyOnSuccess: false
    },
    server: {
      host: '0.0.0.0',
      port: '8080',
      enableSSL: true,
      sslCert: '/path/to/cert.pem',
      sslKey: '/path/to/key.pem',
      sessionTimeout: '3600',
      maxConcurrentTests: '10'
    },
    security: {
      jwtSecret: '******',
      jwtExpiration: '24h',
      enableTwoFactor: false,
      passwordMinLength: '8',
      passwordRequireSpecial: true,
      sessionTimeout: '3600'
    }
  });

  const sections: ConfigSection[] = [
    {
      id: 'database',
      name: '数据库配置',
      icon: <Database className="w-5 h-5" />,
      description: '配置SQL Server数据库连接'
    },
    {
      id: 'email',
      name: '邮件配置',
      icon: <Mail className="w-5 h-5" />,
      description: '配置SMTP邮件服务'
    },
    {
      id: 'dingtalk',
      name: '钉钉配置',
      icon: <MessageSquare className="w-5 h-5" />,
      description: '配置钉钉机器人通知'
    },
    {
      id: 'server',
      name: '服务器配置',
      icon: <Server className="w-5 h-5" />,
      description: '配置HTTP服务器设置'
    },
    {
      id: 'security',
      name: '安全配置',
      icon: <Shield className="w-5 h-5" />,
      description: '配置安全认证设置'
    }
  ];

  const handleConfigChange = (section: string, key: string, value: string | boolean) => {
    setConfigs(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [key]: value
      }
    }));
  };

  const renderConfigSection = () => {
    const currentConfig = configs[activeSection];
    
    switch (activeSection) {
      case 'database':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">数据库主机</label>
                <input
                  type="text"
                  value={currentConfig.host}
                  onChange={(e) => handleConfigChange('database', 'host', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">端口</label>
                <input
                  type="text"
                  value={currentConfig.port}
                  onChange={(e) => handleConfigChange('database', 'port', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">数据库名</label>
                <input
                  type="text"
                  value={currentConfig.database}
                  onChange={(e) => handleConfigChange('database', 'database', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">用户名</label>
                <input
                  type="text"
                  value={currentConfig.username}
                  onChange={(e) => handleConfigChange('database', 'username', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">密码</label>
                <input
                  type="password"
                  value={currentConfig.password}
                  onChange={(e) => handleConfigChange('database', 'password', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">连接超时(秒)</label>
                <input
                  type="number"
                  value={currentConfig.connectionTimeout}
                  onChange={(e) => handleConfigChange('database', 'connectionTimeout', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            <div className="flex space-x-3">
              <button className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                <Database className="w-4 h-4" />
                <span>测试连接</span>
              </button>
            </div>
          </div>
        );
      
      case 'email':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">SMTP主机</label>
                <input
                  type="text"
                  value={currentConfig.smtpHost}
                  onChange={(e) => handleConfigChange('email', 'smtpHost', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">SMTP端口</label>
                <input
                  type="text"
                  value={currentConfig.smtpPort}
                  onChange={(e) => handleConfigChange('email', 'smtpPort', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">发件人邮箱</label>
                <input
                  type="email"
                  value={currentConfig.fromAddress}
                  onChange={(e) => handleConfigChange('email', 'fromAddress', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">发件人名称</label>
                <input
                  type="text"
                  value={currentConfig.fromName}
                  onChange={(e) => handleConfigChange('email', 'fromName', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                checked={currentConfig.enableSSL}
                onChange={(e) => handleConfigChange('email', 'enableSSL', e.target.checked)}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label className="text-sm font-medium text-gray-700">启用SSL</label>
            </div>
            <div className="flex space-x-3">
              <button className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                <Mail className="w-4 h-4" />
                <span>发送测试邮件</span>
              </button>
            </div>
          </div>
        );
      
      default:
        return (
          <div className="text-center py-8">
            <Settings className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-600 mb-2">配置区域</h3>
            <p className="text-gray-500">选择左侧菜单进行配置</p>
          </div>
        );
    }
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">配置管理</h2>
          <p className="text-gray-600 mt-1">管理系统各项配置参数</p>
        </div>
        <div className="flex space-x-3">
          <button className="flex items-center space-x-2 bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors">
            <RefreshCw className="w-5 h-5" />
            <span>重置配置</span>
          </button>
          <button className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            <Save className="w-5 h-5" />
            <span>保存配置</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md">
            <div className="p-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-800">配置分类</h3>
            </div>
            <nav className="p-2">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`w-full flex items-center space-x-3 px-3 py-3 rounded-lg transition-colors text-left mb-1 ${
                    activeSection === section.id 
                      ? 'bg-blue-50 text-blue-600 border-l-4 border-blue-600' 
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {section.icon}
                  <div>
                    <p className="font-medium">{section.name}</p>
                    <p className="text-xs text-gray-500">{section.description}</p>
                  </div>
                </button>
              ))}
            </nav>
          </div>
        </div>

        <div className="lg:col-span-3">
          <div className="bg-white rounded-lg shadow-md">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-800">
                {sections.find(s => s.id === activeSection)?.name || '配置详情'}
              </h3>
              <p className="text-gray-600 mt-1">
                {sections.find(s => s.id === activeSection)?.description}
              </p>
            </div>
            <div className="p-6">
              {renderConfigSection()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};