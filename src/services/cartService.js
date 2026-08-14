import { privateApi } from "./api";

export const addToCart = async (productId, cartToken) => {
  const headers = cartToken ? { "X-Cart-Token": cartToken } : {};
  const response = await privateApi.post(`cart/add/${productId}/`, {}, { headers });

  if (!cartToken && response.data.cart_token) {
    localStorage.setItem("cartToken", response.data.cart_token);
  }

  return response.data; // should ideally be full cart
};



// Get cart items
export const getCartItems = async (cartToken) => {
  const headers = cartToken ? { "X-Cart-Token": cartToken } : {};
  const response = await privateApi.get("cart/", { headers });
  return response.data;
};

export const createCheckoutSession = async (cartToken) => {
  const headers = cartToken ? { "X-Cart-Token": cartToken } : {};
  const response = await privateApi.post("payments/create-checkout-session/", {}, { headers });
  return response.data;
};

export const getCustomerOrders = async () => {
  const response = await privateApi.get("cart/orders/");
  return response.data;
};

// Update quantity of a cart item
export const updateCartItem = async (itemId, quantity) => {
  const response = await privateApi.patch(`cart/item/${itemId}/update/`, { quantity });
  console.log("dfsdfgsfdg", response.data)
  return response.data;
};

// Remove item from cart
export const removeCartItem = async (itemId) => {
  const response = await privateApi.delete(`cart/item/${itemId}/delete/`);
  return response.data;
};
