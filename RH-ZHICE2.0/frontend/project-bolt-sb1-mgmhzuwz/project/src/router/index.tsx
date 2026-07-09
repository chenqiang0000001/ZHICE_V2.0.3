import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from '../store';

// 布局组件
import MainLayout from '../layouts/MainLayout';
import AuthLayout from '../layouts/AuthLayout';

// 页面组件
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';
import Dashboard from '../pages/Dashboard';
import ProjectList from '../pages/projects/ProjectList';
import ProjectDetail from '../pages/projects/ProjectDetail';
import ApiCases from '../pages/api-cases/ApiCases';
import UiCases from '../pages/ui-cases/UiCases';
import TestExecution from '../pages/execution/TestExecution';
import TestReports from '../pages/reports/TestReports';
import ScheduledTasks from '../pages/scheduler/ScheduledTasks';
import SystemConfig from '../pages/config/SystemConfig';
import SystemLogs from '../pages/logs/SystemLogs';
import UserManagement from '../pages/users/UserManagement';

// 权限守卫组件
interface ProtectedRouteProps {
  children: React.ReactNode;
  permission?: string;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, permission }) => {
  const { isAuthenticated, user, permissions } = useSelector((state: RootState) => state.auth);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (permission && !permissions.includes(permission)) {
    return <Navigate to="/403" replace />;
  }

  return <>{children}</>;
};

// 路由配置
const AppRouter: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* 认证相关路由 */}
        <Route path="/auth" element={<AuthLayout />}>
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
        </Route>
        
        {/* 主应用路由 */}
        <Route path="/" element={
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        }>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          
          {/* 项目管理 */}
          <Route path="projects" element={<ProjectList />} />
          <Route path="projects/:id" element={<ProjectDetail />} />
          
          {/* API自动化 */}
          <Route path="api-cases" element={
            <ProtectedRoute permission="api_cases.view">
              <ApiCases />
            </ProtectedRoute>
          } />
          
          {/* UI自动化 */}
          <Route path="ui-cases" element={
            <ProtectedRoute permission="ui_cases.view">
              <UiCases />
            </ProtectedRoute>
          } />
          
          {/* 测试执行 */}
          <Route path="execution" element={<TestExecution />} />
          
          {/* 测试报告 */}
          <Route path="reports" element={<TestReports />} />
          
          {/* 定时任务 */}
          <Route path="scheduler" element={
            <ProtectedRoute permission="scheduler.view">
              <ScheduledTasks />
            </ProtectedRoute>
          } />
          
          {/* 系统配置 */}
          <Route path="config" element={
            <ProtectedRoute permission="config.view">
              <SystemConfig />
            </ProtectedRoute>
          } />
          
          {/* 系统日志 */}
          <Route path="logs" element={
            <ProtectedRoute permission="logs.view">
              <SystemLogs />
            </ProtectedRoute>
          } />
          
          {/* 用户管理 */}
          <Route path="users" element={
            <ProtectedRoute permission="users.view">
              <UserManagement />
            </ProtectedRoute>
          } />
        </Route>
        
        {/* 重定向到登录页 */}
        <Route path="/login" element={<Navigate to="/auth/login" replace />} />
        
        {/* 404页面 */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;
