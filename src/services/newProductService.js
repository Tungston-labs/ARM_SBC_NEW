import api from "./api";

/* ------------------ CATEGORY ------------------ */

export const getCategories = async () => {
  const res = await api.get("products/categories/");
  return res.data.results ?? res.data;
};

export const getCategoryVendors = async (categoryId) => {
  const res = await api.get(`products/categories/${categoryId}/vendors/`);
  return res.data.results ?? res.data;
};

/* ------------------ VENDORS ------------------ */

export const getVendors = async () => {
  const res = await api.get("products/vendors/");
  return res.data.results ?? res.data;
};

export const getVendorProcessors = async (vendorId) => {
  const res = await api.get(`products/vendors/${vendorId}/processors/`);
  return res.data.results ?? res.data;
};

/* ------------------ PROCESSORS ------------------ */

export const getProcessors = async () => {
  const res = await api.get("products/processors/");
  return res.data.results ?? res.data;
};

export const getProcessorBoards = async (processorId) => {
  const res = await api.get(`products/processors/${processorId}/boards/`);
  return res.data.results ?? res.data;
};

export const getProcessorProducts = async (processorId) => {
  const res = await api.get(`products/processors/${processorId}/products/`);
  return res.data.results ?? res.data;
};

/* ------------------ BOARDS ------------------ */

export const getBoards = async () => {
  const res = await api.get("products/boards/");
  return res.data.results ?? res.data;
};

export const getBoardProducts = async (boardId) => {
  const res = await api.get(`products/boards/${boardId}/products/`);
  return res.data.results ?? res.data;
};

export const getProductsByProcessor = async (processorId, params = {}) => {
  const res = await api.get(
    `products/processors/${processorId}/products/`,
    { params }
  );
  return res.data;
};



export const getProduct = async (id) => {
  const res = await api.get(`products/list/${id}/`);
  return res.data;
};
export const getProducts = async (params = {}) => {
  const res = await api.get("products/list/", { params });

  return res.data;
};

export const getSoftwareVendors = async () => {
  const res = await api.get("products/vendors/software/");
  return res.data.results ?? res.data;
};