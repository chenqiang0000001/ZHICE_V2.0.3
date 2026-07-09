import React from 'react';
import { Card, Row, Col, Statistic, Progress, Table, Tag } from 'antd';
import {
  ProjectOutlined,
  ApiOutlined,
  DesktopOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  ClockCircleOutlined,
} from '@ant-design/icons';

const Dashboard: React.FC = () => {
  // 模拟数据
  const stats = {
    totalProjects: 12,
    totalApiCases: 156,
    totalUiCases: 89,
    todayExecutions: 23,
    passRate: 94.2,
    failedCases: 8,
  };

  const recentExecutions = [
    {
      key: '1',
      name: '用户登录接口测试',
      type: 'API',
      status: 'success',
      duration: '2.3s',
      time: '10:30',
    },
    {
      key: '2',
      name: '商品列表UI测试',
      type: 'UI',
      status: 'failed',
      duration: '15.6s',
      time: '10:25',
    },
    {
      key: '3',
      name: '支付流程测试',
      type: 'API',
      status: 'success',
      duration: '5.2s',
      time: '10:20',
    },
  ];

  const columns = [
    {
      title: '测试名称',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: '类型',
      dataIndex: 'type',
      key: 'type',
      render: (type: string) => (
        <Tag color={type === 'API' ? 'blue' : 'green'}>{type}</Tag>
      ),
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag
          icon={status === 'success' ? <CheckCircleOutlined /> : <CloseCircleOutlined />}
          color={status === 'success' ? 'success' : 'error'}
        >
          {status === 'success' ? '成功' : '失败'}
        </Tag>
      ),
    },
    {
      title: '耗时',
      dataIndex: 'duration',
      key: 'duration',
    },
    {
      title: '执行时间',
      dataIndex: 'time',
      key: 'time',
    },
  ];

  return (
    <div>
      <h1 style={{ marginBottom: 24 }}>仪表盘</h1>
      
      {/* 统计卡片 */}
      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col span={6}>
          <Card>
            <Statistic
              title="项目总数"
              value={stats.totalProjects}
              prefix={<ProjectOutlined />}
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="API用例"
              value={stats.totalApiCases}
              prefix={<ApiOutlined />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="UI用例"
              value={stats.totalUiCases}
              prefix={<DesktopOutlined />}
              valueStyle={{ color: '#722ed1' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="今日执行"
              value={stats.todayExecutions}
              prefix={<ClockCircleOutlined />}
              valueStyle={{ color: '#fa8c16' }}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={16}>
        {/* 通过率 */}
        <Col span={12}>
          <Card title="测试通过率" style={{ marginBottom: 16 }}>
            <div style={{ textAlign: 'center' }}>
              <Progress
                type="circle"
                percent={stats.passRate}
                format={(percent) => `${percent}%`}
                strokeColor={{
                  '0%': '#108ee9',
                  '100%': '#87d068',
                }}
              />
              <div style={{ marginTop: 16 }}>
                <Statistic
                  title="失败用例"
                  value={stats.failedCases}
                  valueStyle={{ color: '#ff4d4f' }}
                />
              </div>
            </div>
          </Card>
        </Col>

        {/* 最近执行 */}
        <Col span={12}>
          <Card title="最近执行" style={{ marginBottom: 16 }}>
            <Table
              columns={columns}
              dataSource={recentExecutions}
              pagination={false}
              size="small"
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;
