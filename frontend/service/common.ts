// common.ts
import type { Fetcher } from 'swr';
import { del, get, patch, post, put } from './base';
import { storeTokens, clearTokens, getStoredTokens } from './token-utils';

// 定义类型
export interface LoginParams {
  email: string;
  password: string;
}

export interface AuthResponse {
  access_token: string;
  refresh_token: string;
  expires_in: number;
  user: {
    id: string;
    email: string;
    name?: string;
    role?: string;
  };
  message?: string;
}

export interface RefreshTokenResponse {
  access_token: string;
  refresh_token?: string;
  expires_in: number;
}

// 登录请求
export const login = async ({
  url,
  body,
}: {
  url: string;
  body: LoginParams;
}): Promise<AuthResponse> => {
  try {
    const response: AuthResponse = await post<AuthResponse>(url, body);
    
    if (!response.access_token || !response.refresh_token) {
      throw new Error('登录响应缺少必要的 Token 信息');
    }
    
    storeTokens({
      access_token: response.access_token,
      refresh_token: response.refresh_token,
      expires_in: response.expires_in
    });
    
    return response;
  } catch (error) {
    console.error('Login failed:', error);
    clearTokens();
    throw error;
  }
};

// 刷新 Token 方法
export const refreshAccessToken = async (): Promise<RefreshTokenResponse> => {
  const { refresh_token } = getStoredTokens();
  
  if (!refresh_token) {
    throw new Error('无可用的 refresh_token，需要重新登录');
  }
  
  try {
    const response: RefreshTokenResponse = await post<RefreshTokenResponse>('/auth/refresh-token', {
      refresh_token
    });
    
    storeTokens({
      access_token: response.access_token,
      refresh_token: response.refresh_token || getStoredTokens().refresh_token,
      expires_in: response.expires_in
    });
    
    return response;
  } catch (error) {
    console.error('Token refresh failed:', error);
    clearTokens();
    throw error;
  }
};

// 其他方法保持不变...
export const logout = async () => {
  const { refresh_token } = getStoredTokens();
  
  try {
    if (refresh_token) {
      await post('/auth/logout', { refresh_token });
    }
  } catch (error) {
    console.error('Logout API call failed:', error);
  } finally {
    clearTokens();
  }
};

export const getCurrentUser = async () => {
  return get('/users/me');
};

export const authFetcher: Fetcher<any, string> = async (url) => {
  const response = await get(url);
  return response;
};