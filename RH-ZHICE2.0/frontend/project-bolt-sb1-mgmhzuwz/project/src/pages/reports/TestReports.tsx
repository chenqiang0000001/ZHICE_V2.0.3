import React from 'react';
import { Card, Empty } from 'antd';

const TestReports: React.FC = () => {
  return (
    <div>
      <h1 style={{ marginBottom: 24 }}>测试报告</h1>
      <Card>
        <Empty description="测试报告功能开发中..." />
      </Card>
    </div>
  );
};

export default TestReports;
