// src/services/api.js
// =============================================
// Service layer: Abstraksi komunikasi dengan API
// Menggunakan library AXIOS untuk HTTP requests
// =============================================

import axios from "axios";
// Buat instance axios dengan konfigurasi default
const apiClient = axios.create({
  baseURL: "https://fakestoreapi.com",
  timeout: 10000, // 10 detik timeout
  headers: {
    "Content-Type": "application/json",
  },
});

// Fallback API (jika fakestoreapi down / diblokir)
const fallbackApiClient = axios.create({
  baseURL: "https://dummyjson.com",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptor untuk logging request
apiClient.interceptors.request.use(
  (config) => {
    console.log(`[API] ${config.method.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => Promise.reject(error),
);

const normalizeProduct = (product) => {
  if (!product) return product;

  const output = { ...product };

  if (!output.image) {
    if (output.thumbnail) output.image = output.thumbnail;
    else if (Array.isArray(output.images) && output.images.length > 0)
      output.image = output.images[0];
  }

  if (output.price && typeof output.price === "string") {
    const parsed = Number(output.price);
    if (!isNaN(parsed)) output.price = parsed;
  }

  return output;
};

const normalizeProducts = (data) => {
  if (!data) return [];
  if (Array.isArray(data)) return data.map(normalizeProduct);
  if (data.products && Array.isArray(data.products))
    return data.products.map(normalizeProduct);
  return [];
};

const fetchFromApi = async (path) => {
  try {
    const response = await apiClient.get(path);
    return response.data;
  } catch (primaryError) {
    console.warn(
      `[API] primary API failed (${primaryError.message}). Using fallback API.`,
    );
    try {
      const fallbackResponse = await fallbackApiClient.get(path);

      if (path === "/products")
        return fallbackResponse.data.products || fallbackResponse.data;

      if (path === "/products/categories") return fallbackResponse.data;

      if (path.startsWith("/products/category/")) {
        // dummyjson returns { products: [...] }
        return fallbackResponse.data.products || fallbackResponse.data;
      }

      if (path.startsWith("/products/")) {
        return fallbackResponse.data;
      }

      return fallbackResponse.data;
    } catch (fallbackError) {
      console.error(
        "[API] both primary and fallback APIs failed",
        fallbackError.message,
      );
      throw fallbackError;
    }
  }
};

// Interceptor untuk handling error response
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      console.error(
        `[API Error] ${error.response.status}: ${error.response.statusText}`,
      );
    } else if (error.request) {
      console.error("[API Error] No response received");
    }
    return Promise.reject(error);
  },
);

// Interceptor untuk handling error response
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      console.error(
        `[API Error] ${error.response.status}: ${error.response.statusText}`,
      );
    } else if (error.request) {
      console.error("[API Error] No response received");
    }
    return Promise.reject(error);
  },
);

// === API Functions ===

// Ambil semua produk
export const getProducts = async () => {
  const rawData = await fetchFromApi("/products");
  return normalizeProducts(rawData);
};

// Ambil produk berdasarkan ID
export const getProductById = async (id) => {
  const product = await fetchFromApi(`/products/${id}`);
  return normalizeProduct(product);
};

// Ambil produk berdasarkan kategori
export const getProductsByCategory = async (category) => {
  const rawData = await fetchFromApi(`/products/category/${category}`);
  return normalizeProducts(rawData);
};

// Ambil semua kategori
export const getCategories = async () => {
  const data = await fetchFromApi("/products/categories");
  if (!Array.isArray(data)) return [];

  return data.map((cat) => {
    if (typeof cat === "string") return cat;
    if (cat && typeof cat === "object") {
      return cat.name || cat.slug || cat.url || JSON.stringify(cat);
    }
    return String(cat);
  });
};

export default apiClient;
