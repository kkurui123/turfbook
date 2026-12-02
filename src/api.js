const API_URL =
  import.meta.env.VITE_API_URL || "https://turf-ga2c.onrender.com";

export async function apiRequest(endpoint, options = {}) {
  const token = localStorage.getItem("token");

  const isFormData = options.body instanceof FormData;

  const headers = {
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {})
  };

  if (!isFormData) {
    headers["Content-Type"] = "application/json";
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers
  });

  const contentType = response.headers.get("content-type") || "";

  if (!contentType.includes("application/json")) {
    await response.text();

    throw new Error(
      `API error ${response.status} ${response.statusText}. ` +
        `The server did not return JSON for ${endpoint}. ` +
        `Check that the backend route exists and is deployed.`
    );
  }

  let data;

  try {
    data = await response.json();
  } catch (error) {
    throw new Error(
      `Invalid JSON response from ${endpoint}. ` +
        `Check the backend route and server logs.`
    );
  }

  if (!response.ok) {
    throw new Error(
      data.message ||
        data.error ||
        `Request failed with status ${response.status}`
    );
  }

  return data;
}