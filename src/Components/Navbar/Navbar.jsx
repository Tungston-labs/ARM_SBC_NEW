import React, { useEffect, useState } from "react";
import {
  Nav,
  NavContainer,
  Logo,
  NavLinks,
  NavLinkItem,
  RightSection,
  CartIcon,
  InquiryButton,
  Hamburger,
  MobileMenu,
  MobileNavItem,
  MobileInquiryButton,
} from "./Navbar.Styles";
import { FaBars, FaTimes } from "react-icons/fa";
import logo from "../../assets/main/logo.svg";
import { IoCartOutline } from "react-icons/io5";
 import { Link, NavLink,useLocation,useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchCartItems } from "../../redux/cartSlice";
import { logout } from "../../redux/authSlice";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
const location = useLocation();
  const dispatch = useDispatch();
  const { cart } = useSelector((state) => state.cart);
  const { accessToken } = useSelector((state) => state.auth);
  const cartToken = localStorage.getItem("cartToken");

  useEffect(() => {
    if (accessToken && !cart?.items?.length) {
      dispatch(fetchCartItems({ cartToken }));
    }
  }, [dispatch, cartToken, cart?.items?.length, accessToken]);
  const cartCount = cart?.items?.length || 0;
  return (
    <Nav>
      <NavContainer>
       <Link to="/" style={{ textDecoration: 'none' }}>
  <Logo>
    <img src={logo} alt="ARM SBC" />
  </Logo>
</Link>

   <NavLinks>
  <NavLinkItem to="/" end>
    HOME
  </NavLinkItem>
  <NavLinkItem to="/hardware">
    HARDWARE
  </NavLinkItem>
  <NavLinkItem to="/software">
    SOFTWARE
  </NavLinkItem>
</NavLinks>


        <RightSection>
          <CartIcon onClick={() => navigate("/cartpage")}>
            <IoCartOutline />
            {cartCount > 0 && <span className="badge">{cartCount}</span>}
          </CartIcon>
          <InquiryButton onClick={() => navigate("/inquiry-page")}>
            Enquiry
          </InquiryButton>
          {accessToken && (
            <InquiryButton onClick={() => navigate("/account")}>
              Account
            </InquiryButton>
          )}
          {accessToken && (
            <InquiryButton onClick={() => navigate("/account#orders")}>
              Orders
            </InquiryButton>
          )}
          {!accessToken && (
            <InquiryButton onClick={() => navigate("/register")}>
              Register
            </InquiryButton>
          )}
          <InquiryButton
            onClick={() => {
              if (accessToken) {
                dispatch(logout());
              } else {
                navigate("/customer-login");
              }
            }}
          >
            {accessToken ? "Logout" : "Login"}
          </InquiryButton>
        </RightSection>

        <Hamburger onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </Hamburger>
      </NavContainer>

      {isOpen && (
        <MobileMenu>
          <MobileNavItem as={NavLink} to="/" end>
    Home
  </MobileNavItem>
  <MobileNavItem as={NavLink} to="/hardware">
    Hardware
  </MobileNavItem>
  <MobileNavItem as={NavLink} to="/software">
    Software
  </MobileNavItem>
  <MobileNavItem as={NavLink} to="/cartpage">
    Cart
  </MobileNavItem>
          <MobileInquiryButton onClick={() => navigate("/inquiry-page")}>
            Enquiry
          </MobileInquiryButton>
          {accessToken && (
            <MobileInquiryButton onClick={() => navigate("/account")}>
              Account
            </MobileInquiryButton>
          )}
          {accessToken && (
            <MobileInquiryButton onClick={() => navigate("/account#orders")}>
              Orders
            </MobileInquiryButton>
          )}
          {!accessToken && (
            <MobileInquiryButton onClick={() => navigate("/register")}>
              Register
            </MobileInquiryButton>
          )}
          <MobileInquiryButton
            onClick={() => {
              if (accessToken) {
                dispatch(logout());
              } else {
                navigate("/customer-login");
              }
            }}
          >
            {accessToken ? "Logout" : "Login"}
          </MobileInquiryButton>
        </MobileMenu>
      )}
    </Nav>
  );
};

export default Navbar;
