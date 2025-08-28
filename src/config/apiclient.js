// apiClient.js
const API_BASE = "https://your.api.base";
const getToken = () => sessionStorage.getItem("access_token");

const apiClient = async (endpoint, options = {}) => {
  const token = getToken();

  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers: {
      ...options.headers,
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });

  if (response.status === 401) {
    // Token expired or invalid
    window.location.href = "/login"; // or use your routing library to redirect
    return;
  }

  return response;
};

export default apiClient;
