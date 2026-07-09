import React, { useState, useEffect } from 'react';
import { Layout, Menu, Avatar, Dropdown, Button, theme } from 'antd';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  DashboardOutlined,
  ProjectOutlined,
  ApiOutlined,
  DesktopOutlined,
  PlayCircleOutlined,
  FileTextOutlined,
  ClockCircleOutlined,
  SettingOutlined,
  FileSearchOutlined,
  UserOutlined,
  LogoutOutlined,
  BellOutlined,
} from '@ant-design/icons';
import { RootState, AppDispatch } from '../store';
import { logoutAsync } from '../store/slices/authSlice';
// import GlobalAIAssistant from '../components/GlobalAIAssistant';

const { Header, Sider, Content } = Layout;

// 菜单配置
const menuItems = [
  {
    key: '/dashboard',
    icon: <DashboardOutlined />,
    label: '仪表盘',
  },
  {
    key: '/projects',
    icon: <ProjectOutlined />,
    label: '项目管理',
  },
  {
    key: '/api-cases',
    icon: <ApiOutlined />,
    label: 'API自动化',
    permission: 'api_cases.view',
  },
  {
    key: '/ui-cases',
    icon: <DesktopOutlined />,
    label: 'UI自动化',
    permission: 'ui_cases.view',
  },
  {
    key: '/execution',
    icon: <PlayCircleOutlined />,
    label: '测试执行',
  },
  {
    key: '/reports',
    icon: <FileTextOutlined />,
    label: '测试报告',
  },
  {
    key: '/scheduler',
    icon: <ClockCircleOutlined />,
    label: '定时任务',
    permission: 'scheduler.view',
  },
  {
    key: '/config',
    icon: <SettingOutlined />,
    label: '系统配置',
    permission: 'config.view',
  },
  {
    key: '/logs',
    icon: <FileSearchOutlined />,
    label: '系统日志',
    permission: 'logs.view',
  },
  {
    key: '/users',
    icon: <UserOutlined />,
    label: '用户管理',
    permission: 'users.view',
  },
];

const MainLayout: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch<AppDispatch>();
  
  const { user, permissions } = useSelector((state: RootState) => state.auth);
  const { token } = theme.useToken();

  // 过滤有权限的菜单项
  const filteredMenuItems = menuItems.filter(item => 
    !item.permission || permissions.includes(item.permission)
  );

  // 用户下拉菜单
  const userMenuItems = [
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: '个人资料',
    },
    {
      key: 'settings',
      icon: <SettingOutlined />,
      label: '个人设置',
    },
    {
      type: 'divider' as const,
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: '退出登录',
      onClick: () => {
        dispatch(logoutAsync()).then(() => {
          navigate('/login');
        });
      },
    },
  ];

  const handleMenuClick = ({ key }: { key: string }) => {
    navigate(key);
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      {/* 侧边栏 */}
      <Sider 
        trigger={null} 
        collapsible 
        collapsed={collapsed}
        style={{
          background: token.colorBgContainer,
          borderRight: `1px solid ${token.colorBorder}`,
        }}
      >
        {/* Logo */}
        <div style={{
          height: 64,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderBottom: `1px solid ${token.colorBorder}`,
        }}>
          <img 
            src="/RH_logo.png" 
            alt="瑞辉智测" 
            style={{ 
              height: collapsed ? 32 : 40,
              transition: 'all 0.2s',
            }} 
          />
          {!collapsed && (
            <span style={{ 
              marginLeft: 12, 
              fontSize: 16, 
              fontWeight: 'bold',
              color: token.colorText,
            }}>
              瑞辉智测
            </span>
          )}
        </div>

        {/* 菜单 */}
        <Menu
          mode="inline"
          selectedKeys={[location.pathname]}
          items={filteredMenuItems}
          onClick={handleMenuClick}
          style={{ borderRight: 0 }}
        />
      </Sider>

      <Layout>
        {/* 顶部导航 */}
        <Header style={{
          padding: '0 24px',
          background: token.colorBgContainer,
          borderBottom: `1px solid ${token.colorBorder}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <Button
              type="text"
              icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              onClick={() => setCollapsed(!collapsed)}
              style={{ fontSize: 16 }}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            {/* 通知 */}
            <Button type="text" icon={<BellOutlined />} />

            {/* 用户信息 */}
            <Dropdown menu={{ items: userMenuItems }} placement="bottomRight">
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                cursor: 'pointer',
                padding: '4px 8px',
                borderRadius: token.borderRadius,
              }}>
                <Avatar size="small" icon={<UserOutlined />} />
                <span style={{ marginLeft: 8 }}>{user?.username}</span>
              </div>
            </Dropdown>
          </div>
        </Header>

        {/* 主内容区 */}
        <Content style={{
          margin: 24,
          padding: 24,
          background: token.colorBgContainer,
          borderRadius: token.borderRadius,
          minHeight: 'calc(100vh - 112px)',
        }}>
          <Outlet />
        </Content>
      </Layout>

      {/* 全局AI助手 - 暂时注释 */}
      {/* <GlobalAIAssistant /> */}
    </Layout>
  );
};

export default MainLayout;
