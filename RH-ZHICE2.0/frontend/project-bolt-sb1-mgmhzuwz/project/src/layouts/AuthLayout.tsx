import React from 'react';
import { Layout, Card } from 'antd';
import { Outlet } from 'react-router-dom';

const { Content } = Layout;

const AuthLayout: React.FC = () => {
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Content
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          padding: '50px 0',
        }}
      >
        <Card
          style={{
            width: 400,
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
          }}
        >
          <div style={{ textAlign: 'center', marginBottom: 24 }}>
            <img
              src="/RH_logo.png"
              alt="瑞辉智测"
              style={{ height: 60, marginBottom: 16 }}
            />
            <h1 style={{ margin: 0, color: '#1890ff' }}>瑞辉智测平台</h1>
            <p style={{ margin: 0, color: '#666' }}>智能化测试管理平台</p>
          </div>
          <Outlet />
        </Card>
      </Content>
    </Layout>
  );
};

export default AuthLayout;
