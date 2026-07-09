import React from 'react';
import { Card, Empty } from 'antd';

const UserManagement: React.FC = () => {
  return (
    <div>
      <h1 style={{ marginBottom: 24 }}>用户管理</h1>
      <Card>
        <Empty description="用户管理功能开发中..." />
      </Card>
    </div>
  );
};

export default UserManagement;
