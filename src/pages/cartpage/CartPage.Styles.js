import styled from "styled-components";

const accent = "#c0008b";
const accentHover = "#a9007b";

export const CartContainer = styled.div`
  color: #111;
  margin: auto;
  min-height: 100vh;
  background: #fff;

  @media (min-width: 3840px) {
    font-size: 1.5rem;
  }

  @media (min-width: 7680px) {
    font-size: 2rem;
  }
`;

export const Container = styled.div`
  color: #111;
  padding: 2rem 6rem 0;
  margin: auto;
  max-width: 1440px;
  box-sizing: border-box;

  @media (max-width: 900px) {
    padding: 1.5rem 1rem 0;
  }

  @media (min-width: 3840px) {
    padding: 6rem 12rem;
    font-size: 1.5rem;
  }

  @media (min-width: 7680px) {
    font-size: 2rem;
    padding: 8rem 16rem;
  }
`;

export const CartHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const CartLayout = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(320px, 420px);
  gap: 0;
  align-items: stretch;
  border-top: 1px solid #ececec;

  /* Keep the cart section within the viewport */
  height: calc(100vh - 230px);
  min-height: 500px;
  overflow: hidden;

  @media (max-width: 1050px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
    border-top: 0;
    height: auto;
    min-height: 0;
    overflow: visible;
  }
`;

export const CartList = styled.div`
  min-width: 0;
  padding: 1.5rem 1.75rem 2rem 0;

  overflow-y: auto;
  overflow-x: hidden;

  /* Hide scrollbar - Chrome, Edge, Safari */
  &::-webkit-scrollbar {
    display: none;
  }

  /* Hide scrollbar - Firefox */
  scrollbar-width: none;

  /* Hide scrollbar - IE/old Edge */
  -ms-overflow-style: none;

  @media (max-width: 1050px) {
    padding: 0;
    overflow: visible;
  }
`;

export const CartTitle = styled.h2`
  color: #111;
  font-family: 'Urbanist', sans-serif;
  font-weight: 500;
  font-style: normal;
  line-height: normal;
  font-size: 1.5rem;

  @media (min-width: 900px) {
    font-size: 1.65rem;
  }

  @media (min-width: 1200px) {
    font-size: 1.75rem;
  }

  @media (min-width: 3840px) {
    font-size: 3rem;
  }
`;

export const EnquiryButton = styled.button`
  background: ${accent};
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-family: 'Urbanist', sans-serif;
  font-weight: 600;
  line-height: normal;
  font-size: 0.95rem;
  padding: 0.55rem 1rem;
  transition: all 0.2s ease;

  &:hover {
    background: ${accentHover};
    box-shadow: 0 6px 20px rgba(192, 0, 139, 0.24);
  }
`;

export const CartItem = styled.div`
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 24px;
  padding: 0 0 1.5rem;
  margin-bottom: 0;
  background: #fff;

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
`;

export const ImageWrapper = styled.div`
  display: none;
`;

export const ProductImage = styled.img`
  width: 120px;
  height: auto;
`;

export const ProductDetails = styled.div`
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
`;

export const ProductHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  min-height: 2rem;
`;

export const ProductName = styled.h3`
  color: #111;
  font-family: 'Urbanist', sans-serif;
  font-weight: 500;
  font-size: 1rem;
  margin: 0;

  @media (min-width: 900px) {
    font-size: 1.05rem;
  }
`;

export const ProductSpecs = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin: 0.25rem 0 0.65rem;
`;

export const SpecChip = styled.div`
  position: relative;
  padding: 0 0 0 1.4rem;
  border: 0;
  background: transparent;
  color: #111;
  font-size: 0.92rem;
  line-height: 1.25;

  &::before {
    content: "✓✓";
    position: absolute;
    left: 0;
    top: 0;
    color: ${accent};
    font-size: 0.9rem;
    letter-spacing: -0.18rem;
  }
`;

export const ProductPrice = styled.div`
  color: #111;
  font-size: 0.95rem;
  font-weight: 400;
  margin-top: 0.1rem;

  span {
    color: ${accent};
    font-weight: 600;
  }
`;

export const ItemPriceBlock = styled.div`
  min-width: 120px;
  text-align: right;
  padding-top: 3.1rem;
  color: #111;

  @media (max-width: 700px) {
    text-align: left;
    min-width: 0;
    width: 100%;
    padding-top: 0;
  }
`;

export const ItemPriceLabel = styled.div`
  color: #111;
  font-size: 0.82rem;
  margin-bottom: 6px;
`;

export const ItemPriceValue = styled.div`
  color: ${accent};
  font-size: 1.25rem;
  font-weight: 600;
`;

export const ItemLineTotal = styled.div`
  color: #111;
  font-size: 0.86rem;
  margin-top: 8px;
`;

export const SummaryCard = styled.aside`
  position: sticky;
  top: 0;

  align-self: stretch;

  background: #fcf8fc;
  border: 0;
  border-left: 1px solid #f2e8f0;
  border-radius: 0;

  padding: 2.5rem 1.7rem 2.2rem;

  color: #111;

  min-width: 0;
  height: 100%;
  box-sizing: border-box;

  @media (max-width: 1050px) {
    position: static;
    height: auto;
    border-left: 0;
    border-radius: 6px;
    padding: 1.5rem;
    min-height: 0;
  }
`;

export const SummaryTitle = styled.h3`
  margin: 0 0 1rem;
  font-size: 1.25rem;
  color: #111;
  font-weight: 500;
`;

export const SummaryRow = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding: 0.38rem 0;
  color: #111;
  font-size: 0.9rem;
  font-weight: ${(props) => (props.total ? 500 : 400)};
  border-top: ${(props) => (props.total ? "1px solid #e9e0e7" : "0")};
  margin-top: ${(props) => (props.total ? "0.7rem" : "0")};

  strong {
    color: ${(props) => (props.total ? accent : "#111")};
    font-weight: ${(props) => (props.total ? 600 : 400)};
    text-align: right;
  }
`;

export const ShippingNotice = styled.div`
  margin-top: 0.9rem;
  padding: 0.7rem 1rem;
  border-radius: 2px;
  border: 0;
  background: ${(props) => (props.warning ? "#fff7dc" : "#fff")};
  color: ${(props) => (props.warning ? "#7a5a00" : "#6b6268")};
  font-size: 0.72rem;
  line-height: 1.45;
`;

export const SubmitOrderButton = styled.button`
  width: 100%;
  margin-top: 16px;
  border: 0;
  border-radius: 3px;
  background: ${accent};
  color: #fff;
  font-weight: 700;
  padding: 0.85rem 1rem;
  cursor: pointer;
  box-shadow: none;
  transition: all 0.2s ease;
  font-size: 0.82rem;
  text-transform: uppercase;

  &:hover {
    background: ${accentHover};
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.65;
  }
`;

export const QuantityControl = styled.div`
  display: flex;
  align-items: center;
  gap: 0.35rem;
  background: transparent;
  padding: 0;
  width: max-content;
  border: 0;
  color: #111;
  font-size: 0.9rem;
`;

export const QuantityButton = styled.button`
  background: none;
  border: none;
  color: #111;
  font-size: 1rem;
  cursor: pointer;
  min-width: 20px;
  text-align: center;
  padding: 0;
  transition: color 0.2s ease;

  &:hover {
    color: ${accent};
  }

  &:focus {
    outline: none;
  }
`;

export const QuantityValue = styled.span`
  background: #111;
  border: 1px solid #111;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  font-size: 1rem;
  padding: 0;
  border-radius: 3px;
  cursor: pointer;

  @media (max-width: 600px) {
    width: 1.5rem;
    height: 1.5rem;
    font-size: 0.8rem;
  }
`;

export const RemoveButton = styled.button`
  background: transparent;
  border: 1px solid #f2dbea;
  color: ${accent};
  font-size: 0.9rem;
  cursor: pointer;
  margin-right: 0;
  width: 24px;
  height: 24px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;

  &:hover {
    color: #fff;
    background: ${accent};
    border-color: ${accent};
  }
`;

export const MoreInfo = styled.a`
  font-size: 0.72rem;
  color: ${accent};
  text-decoration: underline;
  margin-left: 2rem;
  transition: color 0.2s ease;
  text-transform: uppercase;

  &:hover {
    color: ${accentHover};
    text-decoration: underline;
  }

  @media (max-width: 600px) {
    font-size: 0.7rem;
    margin-left: 0.5rem;
  }
`;

export const Divider = styled.hr`
  border: none;
  border-top: 1px solid #ececec;
  margin: 1.2rem 0;
`;
