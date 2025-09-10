// base.ts
import axios, { AxiosRequestConfig, AxiosError } from 'axios';
import { getStoredTokens, clearTokens } from './token-utils';

// 注意：这里不再导入 common.ts，而是后续通过动态导入解决 refreshAccessToken 依赖

const instance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || '',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

let isRefreshing = false;
let pendingRequests: ((token: string) => void)[] = [];

// 请求拦截器
instance.interceptors.request.use(
  (config) => {
    const { access_token, expireTime } = getStoredTokens();
    if (access_token && Date.now() < expireTime) {
      config.headers.Authorization = `Bearer ${access_token}`;
    }
    return config;
  },
  (error: AxiosError) => Promise.reject(error)
);

// 响应拦截器 - 使用动态导入解决循环依赖
instance.interceptors.response.use(
  (response) => response.data,
  async (error: AxiosError) => {
    const originalRequest = error.config as AxiosRequestConfig & { _retry?: boolean };
    
    if (originalRequest?._retry) {
      return Promise.reject(error);
    }
    
    if (error.response?.status === 401 && !originalRequest?._retry) {
      originalRequest!._retry = true;
      
      try {
        if (!isRefreshing) {
          isRefreshing = true;
          // 动态导入 refreshAccessToken，避免循环依赖
          const { refreshAccessToken } = await import('./common');
          const { access_token } = await refreshAccessToken();
          
          pendingRequests.forEach(cb => cb(access_token));
          pendingRequests = [];
          return instance(originalRequest);
        } else {
          return new Promise((resolve) => {
            pendingRequests.push((token: string) => {
              if (originalRequest.headers) {
                originalRequest.headers.Authorization = `Bearer ${token}`;
              }
              resolve(instance(originalRequest));
            });
          });
        }
      } catch (refreshError) {
        clearTokens();
        if (typeof window !== 'undefined') {
          const currentPath = window.location.pathname + window.location.search;
          window.location.href = `/login?redirect=${encodeURIComponent(currentPath)}`;
        }
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }
    
    return Promise.reject(error);
  }
);

// 封装请求方法
export const get = async <T>(url: string, config?: AxiosRequestConfig): Promise<T> => {
  return instance.get<T>(url, config) as Promise<T>;
};

export const post = async <T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> => {
  return instance.post<T>(url, data, config) as Promise<T>;
};

export const put = async <T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> => {
  return instance.put<T>(url, data, config) as Promise<T>;
};

export const patch = async <T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> => {
  return instance.patch<T>(url, data, config) as Promise<T>;
};

export const del = async <T>(url: string, config?: AxiosRequestConfig): Promise<T> => {
  return instance.delete<T>(url, config) as Promise<T>;
};