import React from 'react';
import { Card, Empty } from 'antd';

const SystemConfig: React.FC = () => {
  return (
    <div>
      <h1 style={{ marginBottom: 24 }}>系统配置</h1>
      <Card>
        <Empty description="系统配置功能开发中..." />
      </Card>
    </div>
  );
};

export default SystemConfig;
