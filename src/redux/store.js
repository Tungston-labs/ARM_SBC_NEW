import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import productReducer from "./productSlice";
import cartReducer from "./cartSlice";
import inquiryReducer from "./inquirySlice";
import dashboardReducer from "./dashboardSlice";
import reviewReducer from "./reviewSlice";   
import hardwareReducer from "./newProductSlice"
import compareReducer from "./compareSlice"
const store = configureStore({
  reducer: {
    auth: authReducer,
    product: productReducer,
    cart: cartReducer,
    inquiry: inquiryReducer,
    dashboard: dashboardReducer,
    reviews: reviewReducer,
    hardware: hardwareReducer,
    compare:compareReducer,
   
  },
});

export default store;





