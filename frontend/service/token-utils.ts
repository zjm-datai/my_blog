// token-utils.ts
// 提取所有与 Token 存储/获取/清除相关的函数

// 定义 Token 存储结构
interface StoredTokens {
  access_token: string;
  refresh_token: string;
  expireTime: number;
}

// 存储 Token 到本地存储
export const storeTokens = (tokens: { 
  access_token: string; 
  refresh_token: string; 
  expires_in: number 
}) => {
  const { access_token, refresh_token, expires_in } = tokens;
  const expireTime = Date.now() + (expires_in - 10) * 1000; // 留10秒缓冲
  
  localStorage.setItem('access_token', access_token);
  localStorage.setItem('refresh_token', refresh_token);
  localStorage.setItem('token_expire_time', expireTime.toString());
};

// 清除本地 Token
export const clearTokens = () => {
  localStorage.removeItem('access_token');
  localStorage.removeItem('refresh_token');
  localStorage.removeItem('token_expire_time');
};

// 获取本地存储的 Token
export const getStoredTokens = (): StoredTokens => ({
  access_token: localStorage.getItem('access_token') || '',
  refresh_token: localStorage.getItem('refresh_token') || '',
  expireTime: Number(localStorage.getItem('token_expire_time')) || 0
});