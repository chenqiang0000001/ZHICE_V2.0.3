import request from './request';
import { User, LoginForm, RegisterForm } from '../types';

// 登录
export function login(data: LoginForm): Promise<{ token: string; user: User }> {
  return request.post('/auth/login/', data);
}

// 注册
export function register(data: RegisterForm): Promise<User> {
  return request.post('/auth/register/', data);
}

// 获取当前用户信息
export function getCurrentUser(): Promise<User> {
  return request.get('/auth/user/');
}

// 刷新Token
export function refreshToken(): Promise<{ token: string }> {
  return request.post('/auth/refresh/');
}

// 登出
export function logout(): Promise<void> {
  return request.post('/auth/logout/');
}

// 修改密码
export function changePassword(data: {
  old_password: string;
  new_password: string;
}): Promise<void> {
  return request.post('/auth/change-password/', data);
}

// 忘记密码
export function forgotPassword(email: string): Promise<void> {
  return request.post('/auth/forgot-password/', { email });
}

// 重置密码
export function resetPassword(data: {
  token: string;
  password: string;
}): Promise<void> {
  return request.post('/auth/reset-password/', data);
}
