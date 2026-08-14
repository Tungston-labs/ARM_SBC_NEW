import React, { useEffect, useMemo, useState } from "react";
import {
  CartContainer,
  CartHeader,
  CartLayout,
  CartList,
  Container,
  CartTitle,
  EnquiryButton,
  CartItem,
  ProductImage,
  ProductDetails,
  ProductName,
  ProductSpecs,
  ProductPrice,
  ItemLineTotal,
  ItemPriceBlock,
  ItemPriceLabel,
  ItemPriceValue,
  QuantityControl,
  QuantityButton,
  QuantityValue,
  RemoveButton,
  MoreInfo,
  Divider,
  ProductHeader,
  ShippingNotice,
  SubmitOrderButton,
  SummaryCard,
  SummaryRow,
  SummaryTitle,
  ImageWrapper,
  SpecChip,
} from "./CartPage.Styles";
import Navbar from "../../Components/Navbar/Navbar";
import { NavbarContainer } from "../product/singleProduct.style";
import Footer from "../../Components/Footer/Footer";
import ProductBoardImage from "../../Components/ProductCard/ProductBoardImage";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchCartItems,
  updateCartQuantity,
  deleteCartItem,
} from "../../redux/cartSlice";
import { createCheckoutSession } from "../../services/cartService";
import { Link, useNavigate } from "react-router-dom";
import { EmptyState } from "../EnquiryPage/EnquiryDetails.Styles";
import NoEnquiry from "../../assets/inquriy/noenquiry.svg";
import OvalSpinner from "../../Components/spinner/OvalSpinner";
import {
  formatDram,
  formatStorage,
} from "../../utils/specFormat";
import { getCustomerProfile } from "../../services/authService";
import { FiTrash2 } from "react-icons/fi";
const Cart = () => {
  const dispatch = useDispatch();
 const { cart, loading } = useSelector((state) => state.cart); 
const items = cart?.items || [];
const shippingSummary = cart?.summary?.shipping;
  const { accessToken } = useSelector((state) => state.auth);
  const [customerProfile, setCustomerProfile] = useState(null);
  const [submittingOrder, setSubmittingOrder] = useState(false);

  const navigate = useNavigate();
  const cartToken = localStorage.getItem("cartToken");
  useEffect(() => {
    if (accessToken) {
      dispatch(fetchCartItems({ cartToken }));
      getCustomerProfile()
        .then((profile) => setCustomerProfile(profile))
        .catch(() => setCustomerProfile(null));
    }
    
  }, [dispatch, cartToken, accessToken]);

  const increaseQty = (id, currentQty) => {
    dispatch(updateCartQuantity({ itemId: id, quantity: currentQty + 1 }));
  };

  const decreaseQty = (id, currentQty) => {
    if (currentQty > 1) {
      dispatch(updateCartQuantity({ itemId: id, quantity: currentQty - 1 }));
    }
  };

const removeItem = async (id) => {
  try {
    await dispatch(deleteCartItem(id)).unwrap();

    await dispatch(fetchCartItems({ cartToken }));
  } catch (error) {
    toast.error("Failed to remove product");
  }
};

  const formatMoney = (value) => {
    const amount = Number(value);
    if (Number.isNaN(amount)) return "Price on request";
    return `$${amount.toFixed(2)}`;
  };

  const priceOf = (item) => {
    const amount = Number(item?.product?.price || item?.price_at_add);
    return Number.isNaN(amount) ? null : amount;
  };

  const subtotal = useMemo(
    () =>
      items.reduce((sum, item) => {
        const price = priceOf(item);
        return price == null ? sum : sum + price * item.quantity;
      }, 0),
    [items],
  );
  const displayedSubtotal = Number(cart?.summary?.subtotal ?? subtotal);
  const shippingCharge =
    shippingSummary?.shipping_charge != null ? Number(shippingSummary.shipping_charge) : null;
  const totalWithShipping =
    cart?.summary?.total_with_shipping != null
      ? Number(cart.summary.total_with_shipping)
      : shippingCharge != null
        ? displayedSubtotal + shippingCharge
        : null;

  const shippingDetails = customerProfile?.shipping_address_details || {};
  const hasShippingAddress = Boolean(
    shippingDetails.contact_name?.trim() &&
    shippingDetails.country?.trim() &&
    shippingDetails.city?.trim() &&
    shippingDetails.address_line1?.trim(),
  ) || Boolean(customerProfile?.shipping_address?.trim());
  const canSubmitOrder = items.length > 0 && hasShippingAddress;

  const handleSubmitOrder = () => {
    if (!hasShippingAddress) {
      toast.info("Please add your shipping address before checking out.");
      navigate("/account");
      return;
    }

    setSubmittingOrder(true);
    createCheckoutSession(cartToken)
      .then((response) => {
        window.location.href = response.checkout_url;
      })
      .catch((err) => {
        const message =
          err.response?.data?.error ||
          err.response?.data?.message ||
          "Could not start checkout. Please try again.";
        toast.error(message);
        if (message.toLowerCase().includes("shipping address")) {
          navigate("/account");
        }
        setSubmittingOrder(false);
      });
  };

  return (
    <>
      <CartContainer>
        <NavbarContainer>
          <Navbar />
        </NavbarContainer>
        <Container>
          <CartHeader>
            <CartTitle>Cart</CartTitle>
          </CartHeader>
          <Divider />

        {loading ? (
  <OvalSpinner />
) : items.length > 0 ? (
  <CartLayout>
    <CartList>
      {items.map((item) => {
        const unitPrice = priceOf(item);
        const lineTotal = unitPrice == null ? null : unitPrice * item.quantity;

        return (
          <React.Fragment key={item.id}>
            <CartItem>
              <ImageWrapper>
              <ProductImage as={ProductBoardImage} product={item.product} alt={item.product.name} />
              </ImageWrapper>
              <ProductDetails>
                <ProductHeader>
                  <ProductName>{item?.product?.name}</ProductName>
                  <RemoveButton onClick={() => removeItem(item.id)}><FiTrash2 /></RemoveButton>
                </ProductHeader>
                <ProductSpecs>
                  <SpecChip>CPU: {item?.product?.processor?.cpu || "N/A"}</SpecChip>
                  <SpecChip>DRAM: {formatDram(item.product?.dram_config, item.product?.ram_gb, item.product?.memory_type)}</SpecChip>
                  <SpecChip>Storage: {formatStorage(item.product?.emmc_config, item.product?.storage)}</SpecChip>
                </ProductSpecs>
                <ProductPrice>
                  Unit price: <span>{formatMoney(item?.product?.price || item?.price_at_add)}</span>
                </ProductPrice>
                <QuantityControl>
                  Qty:
                  <QuantityButton onClick={() => decreaseQty(item.id, item.quantity)}>−</QuantityButton>
                  <QuantityValue>{item.quantity}</QuantityValue>
                  <QuantityButton onClick={() => increaseQty(item.id, item.quantity)}>+</QuantityButton>
                  <MoreInfo as={Link} to="/hardware">See more like this</MoreInfo>
                </QuantityControl>
              </ProductDetails>
              <ItemPriceBlock>
                <ItemPriceLabel>Line total</ItemPriceLabel>
                <ItemPriceValue>{lineTotal == null ? "Price on request" : formatMoney(lineTotal)}</ItemPriceValue>
                <ItemLineTotal>{formatMoney(item?.product?.price || item?.price_at_add)} x {item.quantity}</ItemLineTotal>
              </ItemPriceBlock>
            </CartItem>
            <Divider />
          </React.Fragment>
        );
      })}
    </CartList>

    <SummaryCard>
      <SummaryTitle>Order Summary</SummaryTitle>
      <SummaryRow>
        <span>Items</span>
        <strong>{items.length}</strong>
      </SummaryRow>
      <SummaryRow>
        <span>Subtotal</span>
        <strong>{formatMoney(displayedSubtotal)}</strong>
      </SummaryRow>
      <SummaryRow>
        <span>Shipment charges</span>
        <strong>{shippingCharge == null ? "To be calculated" : formatMoney(shippingCharge)}</strong>
      </SummaryRow>
      {shippingSummary?.total_weight_kg && (
        <SummaryRow>
          <span>Shipping weight</span>
          <strong>{shippingSummary.total_weight_kg} kg</strong>
        </SummaryRow>
      )}
      {shippingSummary?.chargeable_weight_kg && (
        <SummaryRow>
          <span>Chargeable weight</span>
          <strong>{shippingSummary.chargeable_weight_kg} kg</strong>
        </SummaryRow>
      )}
      {shippingSummary?.zone && (
        <SummaryRow>
          <span>Rate zone</span>
          <strong>{shippingSummary.zone}</strong>
        </SummaryRow>
      )}
      <SummaryRow total>
        <span>{totalWithShipping == null ? "Total before shipment" : "Estimated total"}</span>
        <strong>{formatMoney(totalWithShipping ?? displayedSubtotal)}</strong>
      </SummaryRow>
      <ShippingNotice warning={!hasShippingAddress}>
        {shippingCharge == null
          ? "Shipment charges will be calculated after we review the delivery address and order contents."
          : "Shipment charges are calculated from the configured shipping-rate table and total cart weight."}
      </ShippingNotice>
      {!hasShippingAddress && (
        <ShippingNotice warning>
          Shipping address is not defined. Please add it in your account before submitting this order.
        </ShippingNotice>
      )}
      <SubmitOrderButton onClick={handleSubmitOrder} disabled={submittingOrder}>
        {submittingOrder ? "Redirecting to payment..." : canSubmitOrder ? "Proceed to Payment" : "Add shipping address"}
      </SubmitOrderButton>
    </SummaryCard>
  </CartLayout>
) : (
  <EmptyState>
    {!accessToken ? (
      <div style={{ color: "#fff", textAlign: "center" }}>
        <h3>Please log in to use the cart.</h3>
        <EnquiryButton onClick={() => navigate("/customer-login")}>Customer Login</EnquiryButton>
      </div>
    ) : (
      <img src={NoEnquiry} alt="No product enquiries" />
    )}
  </EmptyState>
)}

        </Container>
      </CartContainer>
      <Footer />
    </>
  );
};

export default Cart;
