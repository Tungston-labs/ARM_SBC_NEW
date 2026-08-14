import styled, { keyframes } from "styled-components";


const gentleFloat = keyframes`
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-6px);
  }
`;

const imageShake = keyframes`
  0%, 100% {
    transform: translateY(0) rotate(0deg);
  }
  20% {
    transform: translateY(-3px) rotate(-2deg);
  }
  40% {
    transform: translateY(1px) rotate(2deg);
  }
  60% {
    transform: translateY(-2px) rotate(-1deg);
  }
  80% {
    transform: translateY(1px) rotate(1deg);
  }
`;

const floatIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

export const Wrapper = styled.div`
  margin-top: 0;
  padding: 60px clamp(1.5rem, 4.8vw, 5rem) 72px;
  display: flex;
  flex-direction: column;
  gap: 28px;

  @media (max-width: 1024px) {
    padding: 10px clamp(20px, 1.8vw, 60px) clamp(20px, 1.8vw, 60px);
    gap: clamp(28px, 2vw, 60px);
  }

  @media (max-width: 760px) {
    margin-top: 0;
    padding: 10px 12px 16px;
    gap: 20px;
  }
`;

export const PageHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: -4px;
`;

export const PageTitle = styled.h1`
  margin: 0;
  color: #141018;
  font-size: 3rem;
  line-height: 1.2;
  font-weight: 500;
  @media (max-width: 1200px) {
     font-size: 2rem;

  }
`;

export const PageSubtitle = styled.p`
  margin: 0;
  color: #2f2834;
  font-size: 16px;
  line-height: 1.4;
`;

export const Card = styled.div`
  padding: ${(props) => (props.$variant === "vendor" ? "26px 24px" : "0")};
  border-radius: 3px;
  background-color: transparent;
  border: ${(props) =>
    props.$variant === "vendor" ? "1px solid #9a6bff" : "0"};
  box-shadow: none;
  color: #141018;
  font-family: 'Urbanist', sans-serif;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);

  &:hover {
    border-color: ${(props) =>
      props.$variant === "vendor" ? "#a8077d" : "transparent"};
    box-shadow: ${(props) =>
      props.$variant === "vendor"
        ? "0 12px 24px rgba(168, 7, 125, 0.06)"
        : "none"};
  }

  @media (max-width: 760px) {
    padding: ${(props) => (props.$variant === "vendor" ? "18px 14px" : "0")};
  }
`;

export const Title = styled.h2`
  font-weight: 600;
  margin: 0 0 16px;
  color: #141018;
  font-size: 22px;
  text-align: left;
  letter-spacing: 0;

  @media (max-width: 760px) {
    font-size: 17px;
    margin-bottom: 14px;
  }
`;

export const VendorSectionHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 34px;
  min-height: 104px;

  ${Title} {
    margin-bottom: 0;
  }

  @media (max-width: 760px) {
    align-items: flex-start;
    gap: 14px;
    min-height: auto;
  }
`;

export const VendorBody = styled.div`
  min-width: 0;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 16px;
`;

export const VendorIntro = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const VendorName = styled.h3`
  margin: 0;
  color: #141018;
  font-size: 22px;
  line-height: 1.2;
  font-weight: 500;
`;

export const VendorDescription = styled.p`
  margin: 0;
  color: #2f2834;
  font-size: 16px;
  line-height: 1.35;
`;

export const VendorLogoWrap = styled.div`
  width: 158px;
  height: 108px;
  border-radius: 3px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #ffffff;
  border: 0;
  color: rgb(154, 107, 255);
  flex-shrink: 0;
  padding: 6px;
  box-sizing: border-box;
  box-shadow: none;
  transition: all 0.3s ease;

  &:hover {
    transform: none;
    box-shadow: none;
  }

  @media (max-width: 760px) {
    width: 88px;
    height: 64px;
  }
`;

export const VendorLogo = styled.img`
  width: 100%;
  height: 100%;
  object-fit: contain;
`;

export const CategoryCards = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: clamp(18px, 1.6vw, 28px);

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
    gap: 14px;
  }
`;

export const CategoryCard = styled.button`
  position: relative;
  min-height: clamp(180px, 14vw, 240px);
  overflow: hidden;
  border: 1px solid
    ${(props) =>
      props.$active ? "rgba(154, 107, 255, 0.7)" : "rgba(154, 107, 255, 0.2)"};
  border-radius: 14px;
  background: linear-gradient(135deg, rgba(43, 37, 52, 0.95) 0%, rgba(23, 11, 39, 0.95) 100%);
  box-shadow: ${(props) =>
    props.$active
      ? "0 0 0 2px rgba(154, 107, 255, 0.3), 0 12px 32px rgba(154, 107, 255, 0.25)"
      : "0 8px 24px rgba(0, 0, 0, 0.3)"};
  color: #fff;
  cursor: pointer;
  font-family: 'Urbanist', sans-serif;
  padding: clamp(24px, 2vw, 32px);
  text-align: left;
  transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    background: ${(props) =>
      props.$active
        ? "linear-gradient(135deg, rgba(154, 107, 255, 0.2), transparent 56%)"
        : "linear-gradient(135deg, rgba(255, 255, 255, 0.03), transparent 58%)"};
    pointer-events: none;
  }

  &:hover {
    transform: translateY(-4px) scale(1.01);
    border-color: rgba(154, 107, 255, 0.6);
    box-shadow: 0 16px 40px rgba(154, 107, 255, 0.3);
  }

  &:active {
    transform: translateY(-2px) scale(0.99);
  }

  @media (max-width: 520px) {
    min-height: 160px;
    padding: 20px;
  }
`;

export const CategoryContent = styled.div`
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  min-height: clamp(120px, 9vw, 170px);
  max-width: 60%;

  @media (max-width: 520px) {
    min-height: 100px;
    max-width: 70%;
  }
`;

export const CategoryKicker = styled.span`
  color: rgb(154, 107, 255);
  font-size: clamp(12px, 0.9vw, 14px);
  font-weight: 700;
  margin-bottom: 10px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

export const CategoryTitle = styled.span`
  color: #fff;
  font-size: clamp(28px, 2.6vw, 48px);
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.02em;

  @media (max-width: 520px) {
    font-size: 32px;
  }
`;

export const CategoryImage = styled.img`
  position: absolute;
  right: clamp(-24px, -1.5vw, -8px);
  bottom: clamp(-32px, -2vw, -12px);
  width: clamp(180px, 16vw, 320px);
  height: clamp(160px, 15vw, 290px);
  object-fit: contain;
  opacity: 0.92;
  z-index: 1;
  filter: drop-shadow(0 12px 24px rgba(0, 0, 0, 0.4));
  transition: all 0.4s ease;

  @media (max-width: 520px) {
    opacity: 0.7;
    right: -48px;
    width: 160px;
    height: 140px;
  }
`;

export const CategoryImageGroup = styled.div`
  position: absolute;
  right: clamp(-20px, -1vw, -4px);
  bottom: clamp(-28px, -1.6vw, -10px);
  width: clamp(240px, 20vw, 400px);
  height: clamp(160px, 14vw, 270px);
  z-index: 1;

  ${CategoryImage} {
    position: absolute;
    width: clamp(140px, 11vw, 240px);
    height: clamp(140px, 11vw, 240px);
    object-fit: contain;
    right: auto;
    bottom: auto;
    opacity: 0.94;
  }

  ${CategoryImage}:first-child {
    left: 0;
    bottom: -4px;
    transform: rotate(-8deg);
  }

  ${CategoryImage}:last-child {
    right: 0;
    bottom: -14px;
    transform: rotate(6deg);
  }

  @media (max-width: 520px) {
    right: -60px;
    opacity: 0.75;
    width: 220px;
    height: 140px;
  }
`;

export const ProcessorDetailsWrapper = styled.div`
  padding: 22px 28px;
  border-radius: 3px;
  display: grid;
  grid-template-columns: 110px minmax(0, 1fr);
  gap: 22px;
  align-items: center;
  margin-bottom: 0;
  background-color: #ffffff;
  box-shadow: none;
  border: 1px solid #9a6bff;
  animation: ${floatIn} 0.6s ease-out;

  @media (max-width: 900px) {
    grid-template-columns: minmax(140px, 180px) minmax(0, 1fr);
    gap: 16px;
    padding: 18px;
  }

  @media (max-width: 720px) {
    grid-template-columns: minmax(0, 1fr);
    padding: 16px;
    gap: 14px;
  }
`;

export const ProcessorInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  color: #141018;
  min-width: 0;
`;

export const ProcessorTitle = styled.h3`
  font-size: 22px;
  color: #141018;
  font-weight: 500;
  letter-spacing: 0;
  line-height: 1.2;
`;

export const ProcessorTagline = styled.p`
  font-size: 16px;
  color: #a8077d;
  opacity: 0.95;
  font-weight: 500;
  line-height: 1.5;
  margin: 0;
`;

export const SpecList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(132px, 1fr));
  gap: 12px;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`;

export const SpecItem = styled.li`
  background: #fbf8fb;
  padding: 12px 14px;
  border-radius: 3px;
  font-size: 16px;
  color: #241e28;
  text-align: left;
  border: 1px solid #f0e6ee;
  transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
  min-height: 54px;

  &:hover {
    transform: none;
    border: 1px solid #a8077d;
    color: #141018;
    box-shadow: none;
    background-color: #fbf8fb;
  }

  span {
    font-weight: 500;
    color: #141018;
    display: block;
    font-size: 16px;
    margin-bottom: 4px;
  }
`;

export const ProcessorImage = styled.img`
  width: 86px;
  height: 86px;
  object-fit: contain;
  border-radius: 3px;
  background: #ffffff;
  padding: 0;

  box-shadow: none;
  border: 0;
  transition: all 0.3s ease;

  &:hover {
    transform: none;
    box-shadow: none;
  }
`;

/* Horizontal scroll list - responsive */
export const List = styled.ul`
  display: flex;
  flex-direction: row;
  gap: 28px;
  overflow-x: auto;
  padding: 0 0 4px;
  margin: 0;
  max-width: 100%;
  scroll-behavior: smooth;

  &::-webkit-scrollbar {
    height: clamp(4px, 0.3vw, 8px);
  }

  &::-webkit-scrollbar-thumb {
    background: #a8077d;
    border-radius: 10px;
  }

  &::-webkit-scrollbar-track {
    background: #fbf8fb;
    border-radius: 10px;
  }

  @media (max-width: 760px) {
    gap: 12px;
  }
`;

/* Vertical container - responsive gap */
export const CartView = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  flex-wrap: wrap;
  margin-top: 12px;
  gap: 1rem;
`;

export const AuthNotice = styled.div`
  padding: 12px 14px;
  border-radius: 10px;
  border: 1px solid rgba(0, 240, 255, 0.25);
  background:rgb(154, 107, 255);
  color: #e2f8ff;
  font-size: 13px;
  line-height: 1.5;
  animation: fadeInUp 0.5s ease-out;
`;

/* Individual tabs/items - fully responsive */
export const ListItem = styled.li`
  padding: 0 16px;
  min-width: 74px;
  width: fit-content;
  cursor: pointer;
  min-height: 54px;

  border-radius: 3px;

  background: ${(props) =>
    props.active
      ? "#a8077d"
      : "#fbf8fb"};

  color: ${(props) => (props.active ? "#fff" : "#141018")};
  border: 1px solid
    ${(props) =>
      props.active ? "#a8077d" : "#f0e6ee"};
  display: flex;
  flex-direction: row;  
  align-items: center;
  justify-content: center;
  gap: clamp(8px, 0.8vw, 20px);

  font-size: 16px;
  font-weight: 500;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

  img {
    width: clamp(32px, 2vw, 56px);
    height: clamp(32px, 2vw, 56px);
    object-fit: contain;
    border-radius: clamp(6px, 0.5vw, 10px);
    transition: transform 0.3s ease;
  }

  &:hover {
    transform: none;
    border: 1px solid #a8077d;
    color: #fff;
    box-shadow: 0 6px 14px rgba(168, 7, 125, 0.14);
    background: #a8077d;
    img {
      transform: scale(1.05);
    }
  }

  &:active {
    transform: translateY(0px) scale(0.98);
  }

  @media (max-width: 760px) {
    min-height: 48px;
    min-width: 66px;
    padding: 0 12px;
    font-size: 12px;
    flex-shrink: 0;
  }
`;

/* Product image box */

/* ProductCard adjusts height responsively */
export const ProductCard = styled.div`
  height: clamp(160px, 20vw, 300px);
`;

/* Loading Text */
export const LoadingText = styled.p`
  font-size: clamp(13px, 1.1vw, 18px);
  opacity: 0.7;
  color: #e2e2e2;
  text-align: center;
  animation: fadeIn 0.5s ease-out;
`;

/* Product Box – compact & sleek */
export const ProductBox = styled.div`
  width: 100%;
  flex-shrink: 0;

  padding: 26px 38px;

  border-radius: 3px;
  background-color: #ffffff;

  display: grid;
  grid-template-columns: 138px minmax(0, 1fr);
  align-items: start;
  gap: 32px;

  margin: 0;

  box-shadow: none;
  border: 1px solid #9a6bff;
  transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
  animation: ${floatIn} 0.7s ease-out;

  &:hover {
    transform: none;
    border: 1px solid #a8077d;
    color: #141018;
    box-shadow: 0 12px 24px rgba(168, 7, 125, 0.06);
    background-color: #ffffff;
  }

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
    max-width: 100%;
    min-height: auto;
    padding: 18px;
    gap: 18px;
  }
`;

export const BoardGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  justify-content: flex-start;
  gap: 18px;
  align-items: stretch;
  animation: ${floatIn} 0.7s ease-out;

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
    gap: 12px;
  }
`;

/* Product Image (scales smoothly with playful shaking animation) */
export const ProductImage = styled.div`
  width: 138px;
  height: 160px;

  border-radius: 3px;
  overflow: hidden;

  background: #ffffff;
  box-shadow: none;
  border: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.4s ease;
  position: relative;
  grid-row: 1 / span 5;

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    padding: 0;
    transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  }

  &:hover {
    box-shadow: none;
    border-color: transparent;

    img {
      transform: none;
    }
  }

  @media (max-width: 760px) {
    width: 140px;
    height: 170px;
    grid-row: auto;
  }
`;

export const ProductHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: flex-start;
  gap: 12px;
  margin-top: 0;
  flex-wrap: wrap;
`;

export const BoardSpecGrid = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: repeat(4, minmax(118px, 1fr));
  gap: 12px;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

export const BoardSpec = styled.div`
  min-height: 58px;
  padding: 12px 14px;
  border: 1px solid #f0e6ee;
  border-radius: 3px;
  background: #fbf8fb;
  color: #141018;
  transition: all 0.3s ease;

  &:hover {
    border: 1px solid #a8077d;
    color: #141018;
    box-shadow: none;
    background-color: #fbf8fb;
  }

  label {
    display: block;
    color: #5b5260;
    font-size: 16px;
    line-height: 1.1;
    margin-bottom: 1px;
    font-weight: 500;
  }

  span {
    display: block;
    color: #141018;
    font-size: 16px;
    font-weight: 500;
    line-height: 1.15;
    overflow-wrap: anywhere;
  }
`;

export const BoardTagline = styled.p`
  margin: -4px 0 2px;
  color: #a8077d;
  font-size: 16px;
  line-height: 1.25;
  min-height: 18px;
`;

/* Add to Cart Button – responsive */
export const AddToCartButton = styled.button`
  background: linear-gradient(135deg, #ff7e22 0%, #e65c00 100%);
  color: #ffffff;
  border: none;

  padding: 6px 10px;
  margin-top: 6px;

  border-radius: 6px;
  font-size: 12px;
  font-weight: 600;

  cursor: pointer;

  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;

  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0px 3px 8px rgba(230, 92, 0, 0.3);

  svg {
    font-size: 12px;
    transition: transform 0.3s ease;
  }

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0px 6px 14px rgba(230, 92, 0, 0.5);

    svg {
      transform: translateX(2px);
    }
  }

  &:active {
    transform: translateY(0px) scale(0.98);
  }
`;

export const ProductName = styled.p`
  margin: 0;

  font-size: 22px;
  font-weight: 500;
  letter-spacing: 0.1px;

  color: #141018;

  line-height: 1.2;

  overflow: hidden;
  text-overflow: ellipsis;

  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
`;

export const ProductMeta = styled.div`
  margin-top: 4px;

  display: flex;
  flex-direction: column;
  gap: 3px;

  font-size: 16px;
  color: #5b5260;

  span {
    opacity: 0.95;
  }
`;

export const Availability = styled.span`
  color: ${(props) => (props.available ? "#16a34a" : "#dc2626")};
  background: ${(props) =>
    props.available ? "rgba(22, 163, 74, 0.1)" : "rgba(220, 38, 38, 0.1)"};
  border: 1px solid
    ${(props) =>
      props.available
        ? "rgba(22, 163, 74, 0.3)"
        : "rgba(220, 38, 38, 0.3)"};
  border-radius: 12px;
  padding: 2px 6px;
  font-weight: 500;
  font-size: 10px;
  white-space: nowrap;
  transition: all 0.3s ease;

  &:hover {
    box-shadow: 0px 3px 6px
      ${(props) =>
        props.available ? "rgba(22, 163, 74, 0.2)" : "rgba(220, 38, 38, 0.2)"};
  }
`;

/* View More Button – fully responsive */
export const ViewMoreBtn = styled.button`
  border: 1px solid #a8077d;
  border-radius: 3px;

  padding: 9px 16px;
  margin-top: 4px;
  background: #A8077D;

  color: #fff;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;

  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;

  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: none;

  &:hover {
    transform: none;
    background: #000;
    box-shadow: 0 6px 14px rgba(168, 7, 125, 0.18);
    border-color: #a8077d;
  }

  &:active {
    transform: translateY(0px) scale(0.98);
    background: #000;
  }
`;

export const Container = styled.div`
  width: 100%;
  min-height: 100vh;
  padding: 0;
  box-sizing: border-box;
  background: #ffffff;
  overflow-y: visible;

  @media (max-width: 1024px) {
    padding: 0 clamp(16px, 2vw, 60px) clamp(32px, 2.4vw, 80px);
  }

  @media (max-width: 760px) {
    padding: 0 12px 24px;
    overflow-x: hidden;
  }
`;
