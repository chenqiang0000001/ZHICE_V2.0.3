import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { User, LoginForm } from '../../types';
import * as authApi from '../../api/auth';

// 异步actions
export const loginAsync = createAsyncThunk(
  'auth/login',
  async (loginData: LoginForm) => {
    // 模拟登录 - 临时用于测试
    if (loginData.username === 'admin' && loginData.password === '123456') {
      const mockResponse = {
        token: 'mock-jwt-token-' + Date.now(),
        user: {
          id: 1,
          username: 'admin',
          email: 'admin@rhzhice.com',
          role: 'admin' as const,
          department: '技术部',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        }
      };
      localStorage.setItem('token', mockResponse.token);
      return mockResponse;
    } else {
      throw new Error('用户名或密码错误');
    }

    // 真实API调用（当后端准备好时启用）
    // const response = await authApi.login(loginData);
    // localStorage.setItem('token', response.token);
    // return response;
  }
);

export const getCurrentUserAsync = createAsyncThunk(
  'auth/getCurrentUser',
  async () => {
    // 模拟获取用户信息 - 临时用于测试
    const token = localStorage.getItem('token');
    if (token && token.startsWith('mock-jwt-token')) {
      return {
        id: 1,
        username: 'admin',
        email: 'admin@rhzhice.com',
        role: 'admin' as const,
        department: '技术部',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
    } else {
      throw new Error('Token无效');
    }

    // 真实API调用（当后端准备好时启用）
    // return await authApi.getCurrentUser();
  }
);

export const logoutAsync = createAsyncThunk(
  'auth/logout',
  async () => {
    await authApi.logout();
    localStorage.removeItem('token');
  }
);

// 状态类型
interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  permissions: string[];
  loading: boolean;
  error: string | null;
}

// 初始状态
const initialState: AuthState = {
  isAuthenticated: !!localStorage.getItem('token'),
  user: null,
  permissions: [],
  loading: false,
  error: null,
};

// Slice
const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setPermissions: (state, action: PayloadAction<string[]>) => {
      state.permissions = action.payload;
    },
  },
  extraReducers: (builder) => {
    // 登录
    builder
      .addCase(loginAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginAsync.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.user = action.payload.user;
        state.error = null;
        // 设置管理员权限
        state.permissions = [
          'api_cases.view', 'api_cases.add', 'api_cases.change', 'api_cases.delete',
          'ui_cases.view', 'ui_cases.add', 'ui_cases.change', 'ui_cases.delete',
          'scheduler.view', 'scheduler.add', 'scheduler.change', 'scheduler.delete',
          'config.view', 'config.change',
          'logs.view',
          'users.view', 'users.add', 'users.change', 'users.delete',
        ];
      })
      .addCase(loginAsync.rejected, (state, action) => {
        state.loading = false;
        state.isAuthenticated = false;
        state.user = null;
        state.error = action.error.message || '登录失败';
      });

    // 获取用户信息
    builder
      .addCase(getCurrentUserAsync.pending, (state) => {
        state.loading = true;
      })
      .addCase(getCurrentUserAsync.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
      })
      .addCase(getCurrentUserAsync.rejected, (state) => {
        state.loading = false;
        state.isAuthenticated = false;
        state.user = null;
        localStorage.removeItem('token');
      });

    // 登出
    builder
      .addCase(logoutAsync.fulfilled, (state) => {
        state.isAuthenticated = false;
        state.user = null;
        state.permissions = [];
      });
  },
});

export const { clearError, setPermissions } = authSlice.actions;
export default authSlice.reducer;
