
import styled from "styled-components";
import { FiSearch } from "react-icons/fi";
import { NavLink } from "react-router-dom";

const magenta = "#a8077d";
export const Nav = styled.nav`
  width: 100%;
  padding: 0;
  background: #151515;
  color: #fff;
  position: sticky;
  top: 0;
  z-index: 1000;
  box-shadow: 0 8px 24px rgba(15, 12, 18, 0.12);
  transition: all 0.25s ease;

  @media (max-width: 768px) {
    top: 0;
    width: 100%;
    margin: 0;
    border-radius: 0;
  }
`;

export const NavContainer = styled.div`
  width: 100%;
  margin: 0 auto;
  min-height: 82px;
  padding: 0.7rem clamp(1rem, 4vw, 4.8rem);
  display: flex;
  align-items: center;
  gap: clamp(2rem, 4.4vw, 5rem);
  box-sizing: border-box;

  @media (min-width: 1500px) {
    padding-left: clamp(4rem, 6vw, 6.5rem);
    padding-right: clamp(4rem, 6vw, 6.5rem);
  }
`;


export const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-weight: 700;
  font-size: 4rem;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  flex-shrink: 0;

  &:hover {
    transform: translateY(-1px);
  }

  img,
  svg {
    width: clamp(106px, 9vw, 132px);
    height: auto;
    max-height: 68px;
    transition: transform 0.3s ease;
  }

  &:hover img,
  &:hover svg {
    transform: scale(1.06);
  }

  span {
    white-space: nowrap;
    font-size: clamp(1.2rem, 2vw, 2rem);
    background: rgb(154, 107, 255);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  @media (max-width: 480px) {
    font-size: 1.1rem;
    gap: 0.5rem;

    img,
    svg {
      width: 38px;
    }

    span {
      font-size: 1.1rem;
    }
  }
`;

export const NavLinks = styled.div`
  display: flex;
  align-items: center;
  gap: clamp(2.5rem, 5vw, 5.8rem);
  font-family: 'Urbanist', sans-serif;
  list-style: none;
  margin: 0;
  flex: 1 1 auto;

  @media (max-width: 900px) {
    display: none;
  }
`;

export const Badge = styled.span`
  color: #fff;
  background: #000;
  font-size: 0.75rem;
  font-weight: bold;
  border-radius: 50%;
  padding: 0.25rem 0.6rem;
  min-width: 20px;
  height: 20px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  position: absolute;
  top: -8px;
  right: -10px;
  box-shadow: 0 2px 8px black;
  animation: pulse 2s ease-in-out infinite;

  @keyframes pulse {
    0%, 100% {
      box-shadow: 0 2px 8px rgba(154, 107, 255, 0.3);
    }
    50% {
      box-shadow: 0 2px 16px rgba(154, 107, 255, 0.6);
    }
  }
`;

export const NavLinkItem = styled(NavLink)`
  position: relative;
  text-decoration: none;
  color: #FFF;
  font-size: clamp(1rem, 0.94vw, 1.15rem);
  font-family: 'Urbanist', sans-serif;
  font-weight: 400;
  line-height: 1;
  padding: 0.6rem 0;
  transition: all 0.3s ease;

  &::after {
    content: '';
    position: absolute;
   
  }

  &.active {
    color:  ${magenta};
    font-weight: 700;

    &::after {
      width: 100%;
    }
  }

  &:hover {
    color:  ${magenta};

    &::after {
      width: 100%;
    }
  }

  @media (max-width: 1200px) {
    font-size: clamp(0.85rem, 1vw, 1rem);
  }

  @media (max-width: 900px) {
    font-size: 0.6rem;
  }
`;

export const RightSection = styled.div`
  display: flex;
  align-items: center;
  gap: 0.72rem;
  flex-shrink: 0;

  @media (max-width: 900px) {
    display: none;
  }
`;


export const SearchBox = styled.div`
  position: relative;
  width: clamp(200px, 18vw, 300px);
  display: flex;
  align-items: center;
  font-family: 'Urbanist', sans-serif;
`;


export const SearchInput = styled.input`
  width: 100%;
  padding: clamp(0.5rem, 0.8vw, 0.7rem) clamp(1rem, 1.2vw, 1.2rem) clamp(0.5rem, 0.8vw, 0.7rem) clamp(2rem, 2.2vw, 2.4rem);
  border: 1px solid rgba(154, 107, 255, 0.3);
  border-radius: 8px;
  font-size: clamp(0.9rem, 1vw, 1rem);
  background: rgba(154, 107, 255, 0.12);
  color: #fff;
  outline: none;
  font-family: 'Urbanist', sans-serif;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

  &::placeholder {
    color: #8a7fa0;
  }

  &:focus {
    border-color: rgba(154, 107, 255, 0.6);
    background: rgba(154, 107, 255, 0.18);
    box-shadow: 0 0 16px rgba(154, 107, 255, 0.2);
  }

  &:hover {
    border-color: black;
  }
`;

export const SearchIcon = styled(FiSearch)`
  position: absolute;
  left: clamp(0.6rem, 0.8vw, 1rem);
  top: 50%;
  transform: translateY(-50%);
  color: #9483a6;
  font-size: clamp(1rem, 1.2vw, 1.3rem);
  pointer-events: none;
  transition: color 0.3s ease;

  ${SearchInput}:focus ~ & {
    color: rgb(154, 107, 255);
  }
`;

export const CartIcon = styled.div`
  position: relative;
  font-size: 1.65rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  color: #ffffff;

  &:hover {
    transform: scale(1.12);
    color: #d613a1;
  }

  .badge {
    position: absolute;
    top: -6px;
    right: -10px;
    background: #d613a1;
    color: white;
    border-radius: 50%;
    padding: 0.2rem 0.5rem;
    font-size: 0.75rem;
    font-weight: bold;
    min-width: 20px;
    height: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 2px 8px black;
  }
`;
export const InquiryButton = styled.button`
  min-width: 82px;
  min-height: 36px;
  padding: 0.62rem 0.95rem;

  background: ${({ $active }) => ($active ? magenta : "#fff")};
  border: 1px solid #ffffff;
  border-radius: 2px;

  color: ${({ $active }) => ($active ? "#fff" : "#000")};

  font-weight: 600;
  font-size: clamp(1rem, 0.94vw, 1.15rem);
  text-transform: uppercase;
  cursor: pointer;

  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

  &:hover {
    background: #000;
    color: #fff;
  }

  &:active {
    background: ${magenta};
    color: #fff;
  }

  @media (max-width: 900px) {
    font-size: 0.9rem;
    padding: 0.5rem 1rem;
  }
`;

export const Hamburger = styled.div`
  display: none;
  font-size: clamp(1.4rem, 1.8vw, 1.8rem);
  cursor: pointer;
  transition: all 0.3s ease;
  color: #e0d8f0;

  &:hover {
    color: rgb(154, 107, 255);
    transform: scale(1.1);
  }

  @media (max-width: 900px) {
    display: block;
  }
`;

export const MobileMenu = styled.div`
  display: flex;
  flex-direction: column;
  background: #2f2f2f;
  padding: clamp(1rem, 1.2vw, 1.5rem);
  gap: clamp(0.8rem, 1vw, 1.2rem);
  border-radius: 0 0 12px 12px;
  border-top: 1px solid rgba(154, 107, 255, 0.2);
  animation: slideInDown 0.3s ease-out;

  @keyframes slideInDown {
    from {
      opacity: 0;
      transform: translateY(-10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

export const MobileNavItem = styled(NavLink)`
  text-decoration: none;
  color: #d8d0e0;
  padding: clamp(0.7rem, 1vw, 1rem);
  border: 1px solid rgba(154, 107, 255, 0.2);
  border-radius: 8px;
  background: rgba(154, 107, 255, 0.08);
  font-size: clamp(0.9rem, 1.1vw, 1rem);
  font-weight: 600;
  text-align: center;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

  &.active {
    background: rgb(111, 66, 193);
    color: #fff;
    border-color: rgba(154, 107, 255, 0.6);
    box-shadow: 0 4px 12px rgba(154, 107, 255, 0.25);
  }

  &:hover {
    background: rgb(111, 66, 193);
    color: #fff;
    border-color: rgba(154, 107, 255, 0.6);
    transform: translateY(-1px);
  }
`;

export const MobileInquiryButton = styled.button`
  width: 100%;
  padding: clamp(0.7rem, 1vw, 1rem);
  background: #a8077d;
  border: none;
  border-radius: 8px;
  color: white;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 4px 12px rgba(154, 107, 255, 0.25);

  &:hover {
    background: #c20b91;
    box-shadow: 0 6px 16px rgba(154, 107, 255, 0.35);
    transform: translateY(-2px);
  }

  &:active {
    transform: translateY(0);
  }
`;
