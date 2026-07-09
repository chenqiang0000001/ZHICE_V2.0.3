// 用户相关类型
export interface User {
  id: number;
  username: string;
  email: string;
  role: 'admin' | 'tester' | 'dev';
  department: string;
  created_at: string;
  updated_at: string;
}

export interface LoginForm {
  username: string;
  password: string;
  remember?: boolean;
}

export interface RegisterForm {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
}

// 项目相关类型
export interface Project {
  id: number;
  name: string;
  description: string;
  created_by: number;
  created_at: string;
  updated_at: string;
  is_active: boolean;
  archived: boolean;
}

export interface ProjectForm {
  name: string;
  description?: string;
}

// API用例相关类型
export interface ApiGroup {
  id: number;
  name: string;
  project: number;
  parent?: number;
  children?: ApiGroup[];
}

export interface ApiInterface {
  id: number;
  name: string;
  group: number;
  url: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  headers: Record<string, any>;
  params: Record<string, any>;
  body: Record<string, any>;
  description: string;
  version: string;
  created_by: number;
  created_at: string;
  updated_at: string;
}

export interface ApiTestCase {
  id: number;
  name: string;
  group: number;
  steps: any[];
  assertions: any[];
  data_driven: Record<string, any>;
  priority: 'P0' | 'P1' | 'P2' | 'P3';
  created_by: number;
  created_at: string;
  updated_at: string;
}

// UI用例相关类型
export interface UiElement {
  id: number;
  name: string;
  locator_type: 'id' | 'class' | 'xpath' | 'css' | 'name';
  locator_value: string;
  description: string;
  screenshot?: string;
}

export interface UiTestCase {
  id: number;
  name: string;
  steps: any[];
  assertions: any[];
  priority: 'P0' | 'P1' | 'P2' | 'P3';
  created_by: number;
  created_at: string;
  updated_at: string;
}

// 执行相关类型
export interface TestExecution {
  id: number;
  name: string;
  type: 'api' | 'ui';
  status: 'pending' | 'running' | 'success' | 'failed' | 'cancelled';
  start_time: string;
  end_time?: string;
  duration?: number;
  total_cases: number;
  passed_cases: number;
  failed_cases: number;
  created_by: number;
}

// 报告相关类型
export interface TestReport {
  id: number;
  execution: number;
  summary: {
    total: number;
    passed: number;
    failed: number;
    skipped: number;
    pass_rate: number;
  };
  details: any[];
  created_at: string;
}

// 定时任务相关类型
export interface ScheduledTask {
  id: number;
  name: string;
  description: string;
  cron_expression: string;
  is_active: boolean;
  last_run_time?: string;
  next_run_time?: string;
  created_by: number;
  created_at: string;
  updated_at: string;
}

// 系统配置相关类型
export interface SystemConfig {
  id: number;
  key: string;
  value: any;
  description: string;
  category: 'database' | 'email' | 'notification' | 'storage' | 'security';
}

// 日志相关类型
export interface SystemLog {
  id: number;
  level: 'DEBUG' | 'INFO' | 'WARNING' | 'ERROR';
  message: string;
  module: string;
  user?: number;
  ip_address?: string;
  created_at: string;
}

// 分页相关类型
export interface PaginationParams {
  page?: number;
  page_size?: number;
  search?: string;
  ordering?: string;
}

export interface PaginatedResponse<T> {
  count: number;
  next?: string;
  previous?: string;
  results: T[];
}

// 表格相关类型
export interface TableColumn {
  key: string;
  title: string;
  dataIndex: string;
  width?: number;
  fixed?: 'left' | 'right';
  sorter?: boolean;
  render?: (value: any, record: any, index: number) => React.ReactNode;
}

// 菜单相关类型
export interface MenuItem {
  key: string;
  label: string;
  icon?: React.ReactNode;
  path?: string;
  children?: MenuItem[];
  permission?: string;
}

// 权限相关类型
export interface Permission {
  id: number;
  name: string;
  codename: string;
  content_type: number;
}

export interface Role {
  id: number;
  name: string;
  permissions: Permission[];
}
