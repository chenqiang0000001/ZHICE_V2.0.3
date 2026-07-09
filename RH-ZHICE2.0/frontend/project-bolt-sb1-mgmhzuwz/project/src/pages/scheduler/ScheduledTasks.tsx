import React from 'react';
import { Card, Empty } from 'antd';

const ScheduledTasks: React.FC = () => {
  return (
    <div>
      <h1 style={{ marginBottom: 24 }}>定时任务</h1>
      <Card>
        <Empty description="定时任务功能开发中..." />
      </Card>
    </div>
  );
};

export default ScheduledTasks;
