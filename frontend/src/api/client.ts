import axios from "axios";

const apiClient = axios.create({
  baseURL: "/api",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10_000,
});

// Интерцептор запроса — автоматическая подстановка JWT-токена
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Интерцептор ответа — централизованная обработка ошибок
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      console.error(
        `[API] ${error.response.status}: ${error.response.config?.url}`,
        error.response.data,
      );
    } else {
      console.error("[API] Сетевая ошибка или таймаут", error.message);
    }
    return Promise.reject(error);
  },
);

export default apiClient;
