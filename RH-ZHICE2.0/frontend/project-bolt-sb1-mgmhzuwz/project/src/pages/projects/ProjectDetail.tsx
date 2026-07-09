import React from 'react';
import { Card, Tabs, Button, Space } from 'antd';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeftOutlined } from '@ant-design/icons';

const { TabPane } = Tabs;

const ProjectDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <Space>
          <Button
            icon={<ArrowLeftOutlined />}
            onClick={() => navigate('/projects')}
          >
            返回项目列表
          </Button>
          <h1 style={{ margin: 0 }}>项目详情 - ID: {id}</h1>
        </Space>
      </div>

      <Card>
        <Tabs defaultActiveKey="overview">
          <TabPane tab="项目概览" key="overview">
            <p>项目概览内容...</p>
          </TabPane>
          <TabPane tab="API用例" key="api">
            <p>API用例管理...</p>
          </TabPane>
          <TabPane tab="UI用例" key="ui">
            <p>UI用例管理...</p>
          </TabPane>
          <TabPane tab="执行记录" key="execution">
            <p>执行记录...</p>
          </TabPane>
          <TabPane tab="项目设置" key="settings">
            <p>项目设置...</p>
          </TabPane>
        </Tabs>
      </Card>
    </div>
  );
};

export default ProjectDetail;
