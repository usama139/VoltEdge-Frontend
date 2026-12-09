const API_BASE = import.meta.env.VITE_API_URL
  ? `${import.meta.env.VITE_API_URL.replace(/\/$/, "")}/api`
  : "/api";

export function formatPrice(amount) {
  return `Rs. ${Number(amount || 0).toLocaleString("en-PK")}`;
}

export function getOwnerToken() {
  return localStorage.getItem("owner_token") || "";
}

export function setOwnerToken(token) {
  if (token) {
    localStorage.setItem("owner_token", token);
  } else {
    localStorage.removeItem("owner_token");
  }
}

async function request(path, options = {}) {
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };

  if (options.auth) {
    const token = getOwnerToken();
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
  }

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || `Request failed (${res.status})`);
  }
  return data;
}

export const api = {
  // Public storefront
  getProducts: (params = {}) => {
    const qs = new URLSearchParams();
    if (params.category && params.category !== "All") qs.set("category", params.category);
    if (params.search) qs.set("search", params.search);
    const query = qs.toString() ? `?${qs.toString()}` : "";
    return request(`/products${query}`);
  },
  placeOrder: (payload) =>
    request("/orders", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  // Owner portal
  ownerLogin: (password) =>
    request("/auth/login", {
      method: "POST",
      body: JSON.stringify({ password }),
    }),
  createProduct: (product) =>
    request("/products", {
      method: "POST",
      auth: true,
      body: JSON.stringify(product),
    }),
  updateProduct: (id, product) =>
    request(`/products/${id}`, {
      method: "PUT",
      auth: true,
      body: JSON.stringify(product),
    }),
  deleteProduct: (id) =>
    request(`/products/${id}`, {
      method: "DELETE",
      auth: true,
    }),
  getOrders: (status = "All") => {
    const query = status && status !== "All" ? `?status=${encodeURIComponent(status)}` : "";
    return request(`/orders${query}`, { auth: true });
  },
  updateOrderStatus: (id, status) =>
    request(`/orders/${id}/status`, {
      method: "PATCH",
      auth: true,
      body: JSON.stringify({ status }),
    }),
  deleteOrder: (id) =>
    request(`/orders/${id}`, {
      method: "DELETE",
      auth: true,
    }),
  uploadImage: async (file) => {
    const formData = new FormData();
    formData.append("image", file);
    const token = getOwnerToken();
    const res = await fetch(`${API_BASE}/upload`, {
      method: "POST",
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body: formData,
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.message || "Image upload failed");
    }
    return data;
  },
};
