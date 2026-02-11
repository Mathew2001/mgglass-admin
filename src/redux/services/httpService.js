import axios from "axios";

const instance = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL,
  timeout: 50000,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
  // If you need cookies on CORS requests:
  withCredentials: true,
});

// token helpers
const getAccessToken = () => localStorage.getItem("accessToken");
const setAccessToken = (token) => localStorage.setItem("accessToken", token);
const clearAccessToken = () => localStorage.removeItem("accessToken");

// IMPORTANT: refresh should use plain axios to avoid interceptor loops
const refreshAccessToken = async () => {
  const API_BASE_URL = process.env.REACT_APP_API_BASE_URL;
  const { data } = await axios.get(`${API_BASE_URL}/user/refresh`, {
    withCredentials: true,
    headers: { Accept: "application/json" },
  });

  // Check if authenticated and token is available
  if (!data?.authenticated || !data?.accessToken) {
    clearAccessToken();
    throw new Error("No valid refresh token available");
  }

  const token = data.accessToken || data.token;
  if (!token) {
    clearAccessToken();
    throw new Error("No access token returned from refresh");
  }
  
  return token;
};

// 1) attach access token to every request
instance.interceptors.request.use(
  (config) => {
    const token = getAccessToken();
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

// 2) auto refresh on 403 and retry original request
instance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (!error.response) return Promise.reject(error);

    const status = error.response.status;
    const isRefreshCall = originalRequest?.url?.includes("/user/refresh");

    // Only attempt refresh on 403 (Forbidden) and not for refresh endpoint itself
    if (status === 403 && !originalRequest._retry && !isRefreshCall) {
      originalRequest._retry = true;

      try {
        const newToken = await refreshAccessToken();
        setAccessToken(newToken);

        originalRequest.headers.Authorization = `Bearer ${newToken}`;
        return instance(originalRequest);
      } catch (e) {
        // Refresh failed - clear tokens and redirect to login
        clearAccessToken();
        // Dispatch logout action if available (will be handled by the app)
        return Promise.reject(error);
      }
    }

    // For 401 (Unauthorized), also try to refresh if we haven't already
    if (status === 401 && !originalRequest._retry && !isRefreshCall) {
      originalRequest._retry = true;

      try {
        const newToken = await refreshAccessToken();
        setAccessToken(newToken);

        originalRequest.headers.Authorization = `Bearer ${newToken}`;
        return instance(originalRequest);
      } catch (e) {
        // Refresh failed - clear tokens
        clearAccessToken();
        return Promise.reject(error);
      }
    }

    return Promise.reject(error);
  }
);


const responseBody = (res) => res.data;

const requests = {
  // params -> query string (?key=value)
  get: (url, params, config) =>
    instance.get(url, { params, ...(config || {}) }).then(responseBody),

  post: (url, data, config) =>
    instance.post(url, data, config).then(responseBody),

  put: (url, data, config) =>
    instance.put(url, data, config).then(responseBody),

  patch: (url, data, config) =>
    instance.patch(url, data, config).then(responseBody),

  // delete can take a config (e.g., headers, params)
  delete: (url, config) =>
    instance.delete(url, config).then(responseBody),
};

export default requests;
export { instance };
