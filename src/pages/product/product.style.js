import styled from "styled-components";
import { circuitBackground } from "../../styles/circuitBackground";

export const AllProductContainer = styled.section`
  width: 100%;
  ${circuitBackground()}
  color: white;
  padding-block: 2rem;
`;

export const ProductHeader = styled.h2`
  margin: 0 auto;
  font-size: 2rem;
  text-align: center;
  font-family: 'Urbanist', sans-serif;
  margin-bottom: 5rem;
  font-weight: 700;
  color: #ffffff;

  @media (width >= 375px) {
    font-size: 1.8rem;
    margin-bottom: 0.5rem;
  }
  @media (width >= 425px) {
    font-size: 1.8rem;
    margin-bottom: 1rem;
  }
  @media (width >= 768px) {
    font-size: 2rem;
    margin-bottom: 1rem;
  }
  @media (width >= 1024px) {
    font-size: 2.5rem;
  }
  @media (width >= 1280px) {
    font-size: 2.5rem;
  }
  @media (width >= 1440px) {
    font-size: 3rem;
  }
  @media (width >= 1960px) {
    font-size: 3.75rem;
  }
  @media (width >= 2560px) {
    font-size: 4.5rem;
    padding-top: 3rem;
  }
  @media (width >= 3840px) {
    font-size: 8rem;
    padding-top: 4rem;
  }
`;

export const ProductCardContainer = styled.div`
  padding: 1rem;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
  justify-items: center;

  @media (min-width: 1024px) {
    grid-template-columns: repeat(3, 1fr);
    padding: 2rem 7rem;
    gap: 2rem 1.5rem;
  }
  @media (width >= 1280px) {
    padding: 3rem 13rem;
    gap: 3rem 2rem;
  }
  @media (width >= 1536px) {
    padding: 4rem 20rem;
    gap: 4rem 2rem;
  }
  @media (width >= 2560px) {
    grid-template-columns: repeat(4, 1fr);
    padding: 5rem 17rem;
    gap: 5rem 3rem;
  }
  @media (width >= 3840px) {
    grid-template-columns: repeat(5, 1fr);
    padding: 6rem 15rem;
  }
`;

export const CenterContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 200px;
  width: 100%;
  text-align: center;
  background: transparent;
  color: #9488a6;
  @media (width >= 1024px) {
    height: 500px;
  }
`;

/* ===========================
   Catalog view styles
   (vendors → processors → boards)
   =========================== */

export const VendorSection = styled.div`
  margin-bottom: 4rem;
`;

export const VendorHeader = styled.h2`
  font-size: 2rem;
  font-weight: 700;
  color: rgb(154, 107, 255);
  margin-left: 3rem;
  margin-bottom: 1.5rem;
  font-family: 'Urbanist', sans-serif;
  display: flex;
  align-items: center;
  gap: 12px;

  img {
    height: 36px;
    width: auto;
  }

  @media (max-width: 768px) {
    font-size: 1.5rem;
    margin-left: 1rem;
  }
`;

export const ProcessorCard = styled.div`
  background: rgba(43, 37, 52, 0.85);
  border: 1px solid rgba(154, 107, 255, 0.15);
  padding: 24px;
  margin: 0 auto 2rem auto;
  width: 90%;
  border-radius: 20px;
  color: white;
  transition: border-color 0.3s ease, box-shadow 0.3s ease;

  &:hover {
    border-color: rgba(154, 107, 255, 0.3);
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(154, 107, 255, 0.1);
  }

  @media (max-width: 768px) {
    width: 95%;
    padding: 18px;
  }
`;

export const ProcessorHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1.3rem;
  gap: 1rem;

  h3 {
    font-size: 1.6rem;
    font-weight: 600;
    margin: 0;
    color: #fff;
  }

  .sub {
    font-size: 0.9rem;
    opacity: 0.7;
    color: #c4b8d8;
  }

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;

    h3 {
      font-size: 1.3rem;
    }
  }
`;

export const HighlightsRow = styled.div`
  display: flex;
  gap: 10px;
  flex-wrap: wrap;

  span {
    padding: 6px 12px;
    border-radius: 999px;
    font-size: 0.75rem;
    border: 1px solid rgba(154, 107, 255, 0.25);
    background: rgba(154, 107, 255, 0.1);
    color: #e0d8f0;
    white-space: nowrap;
    transition: background 0.2s ease;

    &:hover {
      background: rgba(154, 107, 255, 0.2);
    }
  }
`;

export const BoardsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 18px;
  margin-top: 1rem;
`;

export const BoardCard = styled.div`
  background: rgba(23, 11, 39, 0.6);
  border: 1px solid rgba(154, 107, 255, 0.1);
  border-radius: 16px;
  padding: 16px;
  color: white;
  display: flex;
  flex-direction: column;
  gap: 8px;
  transition: transform 0.28s ease, border-color 0.28s ease, box-shadow 0.28s ease;

  &:hover {
    transform: translateY(-4px);
    border-color: rgba(154, 107, 255, 0.3);
    box-shadow: 0 8px 24px rgba(154, 107, 255, 0.1);
  }

  img {
    width: 100%;
    border-radius: 10px;
    object-fit: cover;
    background: rgb(23, 11, 39);
    margin-bottom: 0.5rem;
  }

  h4 {
    font-size: 1.05rem;
    font-weight: 600;
    margin: 0;
    color: #fff;
  }

  .tagline {
    font-size: 0.88rem;
    color: #c4b8d8;
  }

  .specs {
    margin-top: 4px;
    font-size: 0.83rem;
    color: #a89bb8;
    line-height: 1.5;
  }
`;
