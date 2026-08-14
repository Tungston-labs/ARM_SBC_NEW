import api,{privateApi} from "./api";

export const loginAdmin = async (email, password) => {
  const response = await api.post("accounts/login/", { email, password });
  return response.data;
};

export const loginCustomer = async (email, password) => {
  const response = await api.post("accounts/customers/login/", { email, password });
  return response.data;
};

export const registerCustomer = async (payload) => {
  const response = await api.post("accounts/customers/register/", payload);
  return response.data;
};

export const getCustomerProfile = async () => {
  const response = await privateApi.get("accounts/customers/me/");
  return response.data;
};

export const updateCustomerProfile = async (payload) => {
  const response = await privateApi.patch("accounts/customers/me/", payload);
  return response.data;
};

export const verifyCustomerEmail = async (token) => {
  const response = await api.post(`accounts/customers/verify-email/${token}/`);
  return response.data;
};

export const resendCustomerVerification = async (email) => {
  const response = await api.post("accounts/customers/resend-verification/", { email });
  return response.data;
};

export const requestCustomerEmailChange = async (new_email) => {
  const response = await privateApi.post("accounts/customers/change-email/", { new_email });
  return response.data;
};

export const confirmCustomerEmailChange = async (token) => {
  const response = await api.post(`accounts/customers/confirm-email-change/${token}/`);
  return response.data;
};

export const refreshAccessToken = async (refresh) => {
  const response = await privateApi.post("accounts/token/refresh/", { refresh });
  return response.data;
};

export const sendOTP = async (email) => {
  const response = await api.post("accounts/forgot-password/", { email });
  return response.data;
};

export const verifyOTP = async (email, otp) => {
  const response = await api.post("accounts/verify-otp/", { email, otp });
  return response.data;
};

export const resetPassword = async (email, new_password) => {
  const response = await api.post("accounts/reset-password/", { email, new_password });
  return response.data;
};

export const changePasswordAPI = async (
  current_password,
  new_password,
  confirm_new_password,
  token
) => {
  const response = await privateApi.post(
    "accounts/change-password/",
    { current_password, new_password, confirm_new_password },
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return response.data;
};


export const logoutUser = async (refresh) => {
  const response = await privateApi.post("accounts/logout/", { refresh });
  return response.data;
};
