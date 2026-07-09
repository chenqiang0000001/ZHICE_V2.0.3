import React from 'react';
import { Card, Empty } from 'antd';

const TestExecution: React.FC = () => {
  return (
    <div>
      <h1 style={{ marginBottom: 24 }}>测试执行</h1>
      <Card>
        <Empty description="测试执行功能开发中..." />
      </Card>
    </div>
  );
};

export default TestExecution;
