import styled from "styled-components";
import { circuitBackground } from "../../styles/circuitBackground";
import background from "../../assets/main/background2.svg";

export const SoftwareSection = styled.section`
  width: 100%;
  padding: clamp(3.5rem, 5vw, 5rem) clamp(1.5rem, 4.8vw, 5rem);
  background-image: url(${background});
  box-sizing: border-box;
`;

export const SoftwareContainer = styled.div`
  width: 100%;
`;

export const SoftwareHeading = styled.h2`
  font-size: clamp(1.5rem, 2.5vw, 2.2rem);
  font-weight: 700;
  color: #ffffff;
  font-family: 'Urbanist', sans-serif;
  margin-bottom: 12px;
  text-align: center;

  @media (max-width: 480px) {
    font-size: 1.4rem;
  }
`;

export const SoftwareIntro = styled.p`
  font-size: 1.05rem;
  font-family: 'Urbanist', sans-serif;
  line-height: 1.8;
  color:#FFFFFF;
  text-align: center;
  margin-bottom: 32px;
  max-width: 900px;
  margin-left: auto;
  margin-right: auto;
`;

export const SoftwareGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(230px, 1fr));
  gap: 18px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 16px;
  }
`;

export const SoftwareCard = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 20px;
  border-radius: 4px;
  background: rgba(168, 7, 125, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.42);
  box-shadow: none;
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1),
              border-color 0.3s ease,
              box-shadow 0.3s ease;
  backdrop-filter: blur(4px);

  &:hover {
    transform: translateY(-4px);
    border-color: #ffffff;
    box-shadow: 0 16px 32px rgba(46, 5, 36, 0.18);
  }
`;

export const CardHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
`;

export const IconWrap = styled.div`
  width: ${({ $hasLogo }) => ($hasLogo ? "88px" : "46px")};
  height: ${({ $hasLogo }) => ($hasLogo ? "48px" : "46px")};
  border-radius: 2px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: 0;
  color: rgb(154, 107, 255);
  font-size: 1.6rem;
  flex-shrink: 0;
  padding: ${({ $hasLogo, $logoKey }) => {
    if (!$hasLogo) return "0";
    if ($logoKey === "rekory") return "2px";
    return "8px";
  }};
  box-sizing: border-box;
  overflow: hidden;
  transition: background 0.3s ease, border-color 0.3s ease;

  ${SoftwareCard}:hover & {
    background: transparent;
  }
`;

export const ProductLogo = styled.img`
  display: block;
  max-width: 100%;
  max-height: 100%;
  width: 7rem;
  height: 7rem;
  object-fit: contain;
  object-position: center;
  transform: ${({ $logoKey }) =>
    $logoKey === "rekory" ? "scale(1.35)" : "none"};
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);

  ${SoftwareCard}:hover & {
    transform: ${({ $logoKey }) =>
      $logoKey === "rekory" ? "scale(1.48)" : "scale(1.08)"};
  }
`;

export const StatusBadge = styled.span`
  display: inline-flex;
  align-items: center;
  padding: 5px 10px;
  border-radius: 999px;
  font-size: 0.7rem;
  font-weight: 700;
  font-family: 'Urbanist', sans-serif;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: #e2d8ff;
  background: rgba(154, 107, 255, 0.1);
  border: 1px solid rgba(154, 107, 255, 0.25);
  white-space: nowrap;
`;

export const ProductName = styled.h3`
  font-size: 1.05rem;
  font-weight: 500;
  color: #ffffff;
  font-family: 'Urbanist', sans-serif;
  margin: 0;
`;

export const ProductDescription = styled.p`
  font-size: 0.82rem;
  font-family: 'Urbanist', sans-serif;
  line-height: 1.65;
  color: #ffffff;
  margin: 0;
  flex: 1;
`;

export const CardLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: auto;
  font-size: 0.95rem;
  font-weight: 600;
  font-family: 'Urbanist', sans-serif;
  color: #141018;
  background: #ffffff;
  border-radius: 2px;
  padding: 0.55rem 0.8rem;
  width: fit-content;
  text-transform: uppercase;
  font-size: 0.75rem;
  text-decoration: none;
  transition: color 0.2s ease, gap 0.2s ease;

  span {
    display: flex;
    font-size: 1rem;
    transition: transform 0.2s ease;
  }

  &:hover {
    color: #a8077d;
    
    span {
      transform: translate(3px, -3px);
    }
  }
`;

export const ComingSoonNote = styled.p`
  margin-top: auto;
  font-size: 0.85rem;
  font-family: 'Urbanist', sans-serif;
  color: #9488a6;
  font-style: italic;
`;

/* ---------------------- SEARCH BAR STYLES ---------------------- */
export const SearchContainer = styled.div`
  display: none;
  justify-content: center;
  margin-bottom: 40px;
  width: 100%;
`;

export const SearchWrapper = styled.div`
  position: relative;
  width: 100%;
  max-width: 500px;
  display: flex;
  align-items: center;

  .search-icon {
    position: absolute;
    left: 16px;
    color: #9488a6;
    font-size: 1.2rem;
    pointer-events: none;
    transition: color 0.3s ease;
  }

  &:focus-within .search-icon {
    color: rgb(154, 107, 255);
  }
`;

export const SearchInput = styled.input`
  width: 100%;
  padding: 14px 16px 14px 48px;
  border-radius: 12px;
  border: 1px solid rgba(154, 107, 255, 0.25);
  background: rgba(43, 37, 52, 0.6);
  color: #fff;
  font-size: 1rem;
  font-family: 'Urbanist', sans-serif;
  outline: none;
  backdrop-filter: blur(4px);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

  &::placeholder {
    color: #8a7fa0;
  }

  &:hover {
    border-color: rgba(154, 107, 255, 0.4);
    background: rgba(43, 37, 52, 0.8);
  }

  &:focus {
    border-color: rgba(154, 107, 255, 0.7);
    background: rgba(50, 40, 65, 0.9);
    box-shadow: 0 0 20px rgba(154, 107, 255, 0.25), 
                0 0 0 1px rgba(154, 107, 255, 0.2);
  }
`;

export const ClearButton = styled.button`
  position: absolute;
  right: 14px;
  background: transparent;
  border: none;
  color: #8a7fa0;
  font-size: 1.4rem;
  cursor: pointer;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: color 0.2s ease;

  &:hover {
    color: #fff;
  }
`;

export const NoResultsMessage = styled.div`
  text-align: center;
  padding: 40px 20px;
  background: rgba(43, 37, 52, 0.4);
  border: 1px dashed rgba(154, 107, 255, 0.25);
  border-radius: 16px;
  margin-top: 20px;

  h3 {
    font-size: 1.3rem;
    font-weight: 700;
    color: #fff;
    font-family: 'Urbanist', sans-serif;
    margin-bottom: 8px;
  }

  p {
    font-size: 0.95rem;
    color: #9488a6;
    font-family: 'Urbanist', sans-serif;
    margin: 0;
  }
`;
