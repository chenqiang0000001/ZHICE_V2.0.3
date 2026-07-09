import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Project, ProjectForm, PaginatedResponse } from '../../types';
import * as projectApi from '../../api/projects';

// 异步actions
export const getProjectsAsync = createAsyncThunk(
  'project/getProjects',
  async (params?: any) => {
    return await projectApi.getProjects(params);
  }
);

export const createProjectAsync = createAsyncThunk(
  'project/createProject',
  async (data: ProjectForm) => {
    return await projectApi.createProject(data);
  }
);

export const updateProjectAsync = createAsyncThunk(
  'project/updateProject',
  async ({ id, data }: { id: number; data: Partial<ProjectForm> }) => {
    return await projectApi.updateProject(id, data);
  }
);

export const deleteProjectAsync = createAsyncThunk(
  'project/deleteProject',
  async (id: number) => {
    await projectApi.deleteProject(id);
    return id;
  }
);

// 状态类型
interface ProjectState {
  projects: Project[];
  currentProject: Project | null;
  total: number;
  loading: boolean;
  error: string | null;
}

// 初始状态
const initialState: ProjectState = {
  projects: [],
  currentProject: null,
  total: 0,
  loading: false,
  error: null,
};

// Slice
const projectSlice = createSlice({
  name: 'project',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setCurrentProject: (state, action: PayloadAction<Project | null>) => {
      state.currentProject = action.payload;
    },
  },
  extraReducers: (builder) => {
    // 获取项目列表
    builder
      .addCase(getProjectsAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getProjectsAsync.fulfilled, (state, action) => {
        state.loading = false;
        state.projects = action.payload.results;
        state.total = action.payload.count;
      })
      .addCase(getProjectsAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || '获取项目列表失败';
      });

    // 创建项目
    builder
      .addCase(createProjectAsync.fulfilled, (state, action) => {
        state.projects.unshift(action.payload);
        state.total += 1;
      });

    // 更新项目
    builder
      .addCase(updateProjectAsync.fulfilled, (state, action) => {
        const index = state.projects.findIndex(p => p.id === action.payload.id);
        if (index !== -1) {
          state.projects[index] = action.payload;
        }
        if (state.currentProject?.id === action.payload.id) {
          state.currentProject = action.payload;
        }
      });

    // 删除项目
    builder
      .addCase(deleteProjectAsync.fulfilled, (state, action) => {
        state.projects = state.projects.filter(p => p.id !== action.payload);
        state.total -= 1;
        if (state.currentProject?.id === action.payload) {
          state.currentProject = null;
        }
      });
  },
});

export const { clearError, setCurrentProject } = projectSlice.actions;
export default projectSlice.reducer;
