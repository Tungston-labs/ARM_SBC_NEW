import styled, { keyframes } from "styled-components";

const floatInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

/* GLOBAL RESPONSIVE CONTAINER */
export const SingleWrapper = styled.div`
  padding: 48px clamp(1.5rem, 4.8vw, 5rem) 72px;
  display: flex;
  justify-content: stretch;
  width: 100%;
  box-sizing: border-box;
`;

export const SingleCard = styled.div`
  width: 100%;
  color: #141018;
  display: flex;
  flex-direction: column;
  gap: 18px;
  animation: ${floatInUp} 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
`;

export const BackButton = styled.button`
  align-self: flex-start;
  border: 1px solid #e768b9;
  border-radius: 2px;
  background: #ffffff;
  color: #a8077d;
  cursor: pointer;
  font-weight: 600;
  font-size: 12px;
  min-height: 26px;
  padding: 5px 9px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

  &:hover {
    border-color: #a8077d;
    background: #fbf8fb;
    color: #a8077d;
    transform: none;
    box-shadow: none;
  }

  &:active {
    transform: scale(0.97) translateX(-4px);
  }

  @media (min-width: 2560px) {
    font-size: 18px;
    min-height: 52px;
    padding: 12px 20px;
  }
`;

export const TopSection = styled.div`
  display: flex;
  gap: 32px;
  width: 100%;
  padding: 26px 28px;
  background: #ffffff;
  border: 1px solid #e768b9;
  border-radius: 3px;
  box-sizing: border-box;

  @media (max-width: 900px) {
    flex-direction: column;
    gap: 20px;
    padding: 18px;
  }

  @media (min-width: 2560px) {
    gap: 40px;
  }

  @media (min-width: 3840px) {
    gap: 60px;
  }
`;
export const ImageBox = styled.div`
  min-height: 220px;
  background: #ffffff;
  border: 0;
  border-radius: 3px;
  box-shadow: none;
  display: flex;
  gap: 16px;
  padding: 0;

  img {
    width: 50%;
    height: 220px;
    object-fit: contain;
    border-radius: 2px;
    background: #ffffff;
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    border: 0;

    &:hover {
      transform: none;
      box-shadow: none;
      border-color: transparent;
    }
  }

  @media (max-width: 900px) {
    width: 100%;
    min-height: auto;
    flex-direction: column;

    img {
      width: 100%;
      height: 200px;
    }
  }

  @media (min-width: 2560px) {
    height: 500px;
  }

  @media (min-width: 3840px) {
    height: 650px;
  }

  @media (min-width: 7680px) {
    height: 900px;
  }
`;

export const DetailsBox = styled.div`
  display: flex;
  flex-direction: column;
  gap: 9px;
  width: 54%;

  @media (max-width: 900px) {
    width: 100%;
  }
`;

export const Title = styled.h2`
  font-size: 16px;
  font-weight: 500;
  margin: 0;
  line-height: 1.15;
  color: #141018;

  @media (max-width: 480px) {
    font-size: 1.5rem;
  }

  @media (min-width: 2560px) {
    font-size: 2.8rem;
  }

  @media (min-width: 3840px) {
    font-size: 3.2rem;
  }
`;

export const Price = styled.h3`
  font-size: 12px;
  font-weight: 500;
  color: #a8077d;
  margin: 0;

  @media (max-width: 480px) {
    font-size: 1.3rem;
  }

  @media (min-width: 2560px) {
    font-size: 2.2rem;
  }

  @media (min-width: 3840px) {
    font-size: 2.6rem;
  }
`;

export const AvailabilityTag = styled.span`
  padding: 4px 8px;
  background: ${(p) => (p.available ? "#16a34a" : "#dc2626")};
  border-radius: 2px;
  color: #ffffff;
  font-size: 10px;
  width: fit-content;
  transition: all 0.3s ease;

  &:hover {
    transform: scale(1.03);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }

  @media (min-width: 2560px) {
    padding: 10px 20px;
    font-size: 18px;
  }

  @media (min-width: 3840px) {
    padding: 14px 28px;
    font-size: 22px;
  }
`;

export const DetailActions = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
`;

export const AddToCartButton = styled.button`
  border: 1px solid #f39b13;
  border-radius: 2px;
  background: #f39b13;
  color: #ffffff;
  font-weight: 600;
  font-size: 12px;
  padding: 9px 16px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 34px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: none;

  &:hover:not(:disabled) {
    background: #000;
    transform: none;
    box-shadow: 0 6px 14px rgba(243, 155, 19, 0.2);
  }

  &:active:not(:disabled) {
    transform: translateY(0px) scale(0.98);
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.65;
  }
`;

export const SectionTitle = styled.h3`
  font-size: 12px;
  font-weight: 500;
  margin: 0 0 14px;
  color: #141018;
  letter-spacing: 0;

  @media (max-width: 480px) {
    font-size: 1.2rem;
  }

  @media (min-width: 2560px) {
    font-size: 2rem;
  }

  @media (min-width: 3840px) {
    font-size: 2.4rem;
  }
`;

export const SectionPanel = styled.section`
  width: 100%;
  padding: 18px 20px;
  background: #ffffff;
  border: 1px solid #e768b9;
  border-radius: 3px;
  box-sizing: border-box;
`;

export const InfoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(118px, max-content));
  gap: 12px 18px;
  padding: 0;
  background: transparent;
  border: 0;
  border-radius: 0;
  box-shadow: none;
  overflow: visible;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }

  @media (min-width: 2560px) {
    gap: 25px;
    padding: 30px;
  }

  @media (min-width: 3840px) {
    gap: 40px;
    padding: 45px;
  }
`;

export const InfoItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-height: 48px;
  min-width: 118px;
  padding: 11px 13px;
  border: 1px solid #f0e6ee;
  border-radius: 3px;
  background: #fbf8fb;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

  &:hover {
    background: #fbf8fb;
    box-shadow: none;
    transform: none;
    border-color: #e768b9;
  }

  label {
    font-size: 12px;
    color: #000;
    line-height: 1.2;

    @media (min-width: 2560px) {
      font-size: 16px;
    }

    @media (min-width: 3840px) {
      font-size: 20px;
    }
  }

  span {
    font-size: 14px;
    font-weight: 600;
    color: #000;
    line-height: 1.25;
    overflow-wrap: anywhere;

    @media (min-width: 2560px) {
      font-size: 20px;
    }

    @media (min-width: 3840px) {
      font-size: 24px;
    }
  }

  a {
    color: #a8077d;
    font-weight: 700;
    text-decoration: none;

    &:hover {
      color: rgb(180, 140, 255);
      text-decoration: underline;
    }
  }
`;

export const Divider = styled.div`
  height: 1px;
  background: transparent;
  margin: 12px 0 6px;

  @media (min-width: 2560px) {
    margin: 35px 0;
  }

  @media (min-width: 3840px) {
    margin: 50px 0;
  }
`;
