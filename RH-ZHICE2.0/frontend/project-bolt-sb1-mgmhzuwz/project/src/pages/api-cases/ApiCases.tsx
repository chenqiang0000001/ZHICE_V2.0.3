import React from 'react';
import { Card, Empty } from 'antd';

const ApiCases: React.FC = () => {
  return (
    <div>
      <h1 style={{ marginBottom: 24 }}>API自动化</h1>
      <Card>
        <Empty description="API自动化功能开发中..." />
      </Card>
    </div>
  );
};

export default ApiCases;
