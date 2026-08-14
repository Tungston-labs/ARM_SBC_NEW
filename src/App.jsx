// src/App.jsx
import "./App.css";
import { Routes, Route } from "react-router-dom";
import React from "react";
import Header from "./pages/Homepage/Header";
import Login from "./pages/Login/Login";
import CustomerLogin from "./pages/Login/CustomerLogin";
import Register from "./pages/Login/Register";
import VerifyEmail from "./pages/Login/VerifyEmail.jsx";
import ConfirmEmailChange from "./pages/Login/ConfirmEmailChange.jsx";
import Resetpassword from "./pages/Login/Resetpassword";
import Verification from "./pages/Login/Verification.jsx";
import SetNewPassword from "./pages/Login/SetNewPassword";
import Dashboard from "./pages/dashboard/Dashboard";
import Enquiry from "./pages/EnquiryPage/Enquiry";
import EnquiryDetails from "./pages/EnquiryPage/EnquiryDetails";
import InquiryPage from "./pages/Inquiryform/InquiryPage";
import CartPage from "./pages/cartpage/CartPage.jsx";
import CheckoutSuccess from "./pages/checkout/CheckoutSuccess.jsx";
import PersistLogin from "./Components/PersistLogin.jsx";
import ScrollToTop from "./Components/ScrollToTop.jsx";
import AddProduct from "./pages/addproduct/addProduct";
import AddForm from "./pages/addproduct/addForm/addForm.jsx";
import AddViewProduct from "./pages/AddSingleView/AddViewProduct.jsx";
import ProtectedRoute from "./Components/ProtectedRoute";
import CustomerProtectedRoute from "./Components/CustomerProtectedRoute.jsx";
import { ToastContainer, Bounce } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import TermsAndConditions from "./pages/Terms&Privacy/TermsAndConditions.jsx";
import PrivacyPolicy from "./pages/Terms&Privacy/PrivacyPolicy.jsx";
import LegalContact from "./pages/Terms&Privacy/LegalContact.jsx";
import CatalogPage from "./pages/newProduct/newProductList.jsx";
import SingleProductPage from "./pages/newProduct/singleProduct.jsx";
import CustomerAccount from "./pages/Account/CustomerAccount.jsx";

// NOTE: removed unused imports:
//   Products, SingleProduct, SingleProductContainer
import Software from "./pages/product/Software.jsx";
import { Navigate } from "react-router-dom";





function App() {
  return (
    <>
      <ScrollToTop />
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover={false}
        theme="colored"
        transition={Bounce}
      />

      <Routes>
        {/* Public site */}
        <Route path="/" element={<Header />} />
        <Route path="/compare" element={<Navigate to="/hardware" replace />} />
        <Route path="/inquiry-page" element={<InquiryPage />} />
        <Route path="/software" element={<Software />} />
        
     
        <Route path="/hardware" element={<CatalogPage />} />
        <Route path="/hardware/:categoryType" element={<CatalogPage />} />
        <Route path="/hardware/categories/:categoryType" element={<CatalogPage />} />
        <Route path="/product" element={<CatalogPage />} />
        <Route path="/product/:categoryType" element={<CatalogPage />} />
        <Route path="/product/categories/:categoryType" element={<CatalogPage />} />
        <Route path="/categories/:categoryType" element={<CatalogPage />} />

        <Route element={<CustomerProtectedRoute />}>
          <Route path="/cartpage" element={<CartPage />} />
          <Route path="/checkout/success" element={<CheckoutSuccess />} />
          <Route path="/singleproducts/:id" element={<SingleProductPage />} />
          <Route path="/account" element={<CustomerAccount />} />
        </Route>

        {/* auth & misc */}
        <Route path="/login" element={<Login />} />
        <Route path="/customer-login" element={<CustomerLogin />} />
        <Route path="/register" element={<Register />} />
        <Route path="/verify-email/:token" element={<VerifyEmail />} />
        <Route path="/confirm-email-change/:token" element={<ConfirmEmailChange />} />
        <Route path="/reset-password" element={<Resetpassword />} />
        <Route path="/verification" element={<Verification />} />
        <Route path="/setnewpassword" element={<SetNewPassword />} />
        <Route path="/terms" element={<TermsAndConditions />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/legal" element={<LegalContact />} />
        <Route path="/newproduct" element={<CatalogPage />} />
        <Route path="/soft" element={<Software />} />


        {/* <Route path="/singleview" element={<AddViewProduct />} /> */}


        {/* Admin / dashboard area (protected) */}
        <Route element={<PersistLogin />}>
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<Dashboard />} />
            {/* old product details view for admin */}
            <Route path="/products/:productId" element={<AddViewProduct />} />
            <Route path="/enquiry-page" element={<Enquiry />} />
            <Route path="/enquiry-details/:id" element={<EnquiryDetails />} />
            <Route path="/addproduct" element={<AddProduct />} />
            <Route path="/addform" element={<AddForm />} />
            <Route path="/addform/:productId" element={<AddForm />} />
          </Route>
        </Route>
      </Routes>
    </>
  );
}

export default App;
