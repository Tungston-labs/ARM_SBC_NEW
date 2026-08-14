import React, { useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import Navbar from "../../Components/Navbar/Navbar";
import Footer from "../../Components/Footer/Footer";
import { fetchCartItems } from "../../redux/cartSlice";
import {
  SuccessContainer,
  SuccessContent,
  SuccessIcon,
  SuccessTitle,
  SuccessText,
  OrderNumberBadge,
  ActionsRow,
  PrimaryLink,
  SecondaryLink,
} from "./CheckoutSuccess.Styles";

const CheckoutSuccess = () => {
  const [searchParams] = useSearchParams();
  const orderNumber = searchParams.get("order");
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchCartItems({ cartToken: localStorage.getItem("cartToken") }));
  }, [dispatch]);

  return (
    <SuccessContainer>
      <Navbar />
      <SuccessContent>
        <SuccessIcon>✓</SuccessIcon>
        <SuccessTitle>Payment received</SuccessTitle>
        <SuccessText>
          Thank you for your order. We've emailed you a confirmation and our team will begin processing it right
          away.
        </SuccessText>
        {orderNumber && <OrderNumberBadge>Order {orderNumber}</OrderNumberBadge>}
        <ActionsRow>
          <PrimaryLink as={Link} to="/account#orders">View my orders</PrimaryLink>
          <SecondaryLink as={Link} to="/hardware">Continue shopping</SecondaryLink>
        </ActionsRow>
      </SuccessContent>
      <Footer />
    </SuccessContainer>
  );
};

export default CheckoutSuccess;
