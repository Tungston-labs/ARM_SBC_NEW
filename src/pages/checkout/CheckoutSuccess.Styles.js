import styled from "styled-components";

export const SuccessContainer = styled.div`
  color: #fff;
  min-height: 100vh;
  background: linear-gradient(155deg, rgb(57, 24, 100) 0%, rgb(10, 6, 15) 17%);
  background-size: cover;
`;

export const SuccessContent = styled.div`
  max-width: 560px;
  margin: 0 auto;
  padding: 4rem 1.5rem 6rem;
  text-align: center;
`;

export const SuccessIcon = styled.div`
  width: 72px;
  height: 72px;
  margin: 0 auto 1.5rem;
  border-radius: 50%;
  background: rgba(154, 107, 255, 0.15);
  border: 1px solid rgba(154, 107, 255, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2.2rem;
  color: #c084fc;
`;

export const SuccessTitle = styled.h1`
  font-family: 'Urbanist', sans-serif;
  font-weight: 700;
  font-size: 1.8rem;
  margin-bottom: 0.75rem;
`;

export const SuccessText = styled.p`
  color: #d7d1df;
  font-size: 1rem;
  line-height: 1.6;
  margin-bottom: 0.5rem;
`;

export const OrderNumberBadge = styled.div`
  display: inline-block;
  margin: 1.25rem 0 2rem;
  padding: 10px 18px;
  border-radius: 8px;
  background: #1b1820;
  border: 1px solid #302936;
  color: #c084fc;
  font-weight: 700;
  letter-spacing: 0.03em;
`;

export const ActionsRow = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
`;

export const PrimaryLink = styled.a`
  display: inline-block;
  background: #9a6bff;
  color: #fff;
  font-weight: 700;
  padding: 12px 22px;
  border-radius: 8px;
  text-decoration: none;
  transition: background 0.2s ease;

  &:hover {
    background: #7f4ce0;
  }
`;

export const SecondaryLink = styled.a`
  display: inline-block;
  background: transparent;
  color: #d7d1df;
  font-weight: 600;
  padding: 12px 22px;
  border-radius: 8px;
  border: 1px solid #302936;
  text-decoration: none;
  transition: border-color 0.2s ease, color 0.2s ease;

  &:hover {
    border-color: #9a6bff;
    color: #fff;
  }
`;
