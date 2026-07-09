import request from './request';
import { Project, ProjectForm, PaginationParams, PaginatedResponse } from '../types';

// 获取项目列表
export function getProjects(params?: PaginationParams): Promise<PaginatedResponse<Project>> {
  return request.get('/projects/', { params });
}

// 获取项目详情
export function getProject(id: number): Promise<Project> {
  return request.get(`/projects/${id}/`);
}

// 创建项目
export function createProject(data: ProjectForm): Promise<Project> {
  return request.post('/projects/', data);
}

// 更新项目
export function updateProject(id: number, data: Partial<ProjectForm>): Promise<Project> {
  return request.patch(`/projects/${id}/`, data);
}

// 删除项目
export function deleteProject(id: number): Promise<void> {
  return request.delete(`/projects/${id}/`);
}

// 归档项目
export function archiveProject(id: number): Promise<Project> {
  return request.post(`/projects/${id}/archive/`);
}

// 恢复项目
export function restoreProject(id: number): Promise<Project> {
  return request.post(`/projects/${id}/restore/`);
}

// 获取项目成员
export function getProjectMembers(id: number): Promise<any[]> {
  return request.get(`/projects/${id}/members/`);
}

// 添加项目成员
export function addProjectMember(id: number, data: {
  user_id: number;
  role: string;
}): Promise<void> {
  return request.post(`/projects/${id}/members/`, data);
}

// 移除项目成员
export function removeProjectMember(id: number, userId: number): Promise<void> {
  return request.delete(`/projects/${id}/members/${userId}/`);
}

// 更新成员角色
export function updateMemberRole(id: number, userId: number, role: string): Promise<void> {
  return request.patch(`/projects/${id}/members/${userId}/`, { role });
}
