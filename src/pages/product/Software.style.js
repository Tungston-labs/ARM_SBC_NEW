import styled, { keyframes } from "styled-components";

const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(24px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const float = keyframes`
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
`;

export const SoftwarePageMain = styled.div`
  color: #141018;
  min-height: 100vh;
  box-sizing: border-box;
  background: #ffffff;
`;

export const SoftwarePageHero = styled.section`
  width: 100%;
  padding: clamp(3rem, 5vw, 4.6rem) clamp(1.5rem, 4.8vw, 5rem);
  background: #ffffff;
  box-sizing: border-box;
`;

export const SoftwarePageHeroContent = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: clamp(2rem, 6vw, 7rem);
`;

export const SoftwarePageHeroText = styled.div`
  flex: 1 1 45%;
  max-width: 720px;
  text-align: left;
  animation: ${fadeInUp} 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;

  @media (max-width: 768px) {
    flex: 1 1 100%;
    max-width: 100%;
    text-align: center;
  }
`;

export const SoftwarePageHeroImage = styled.div`
  flex: 1 1 45%;
  max-width: 560px;
  animation: ${fadeInUp} 1s cubic-bezier(0.16, 1, 0.3, 1) forwards,
             ${float} 6s ease-in-out infinite;
  display: flex;
  justify-content: center;

  img {
    width: 100%;
    height: auto;
    object-fit: contain;
    border-radius: 0;
    border: 0;
    box-shadow: none;
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);

    &:hover {
      transform: scale(1.03);
      border-color: rgba(154, 107, 255, 0.55);
      box-shadow: 0 16px 40px rgba(154, 107, 255, 0.3),
                  0 0 24px rgba(154, 107, 255, 0.2);
    }
  }

  @media (max-width: 768px) {
    flex: 1 1 100%;
    max-width: 100%;
    text-align: center;
  }
`;

export const SoftwarePageTitle = styled.h1`
  font-size: clamp(1.75rem, 2.4vw, 2.55rem);
  font-weight: 700;
  color: #141018;
  font-family: 'Urbanist', sans-serif;
  margin-bottom: 20px;

  @media (max-width: 480px) {
    font-size: 1.8rem;
  }
`;

export const SoftwarePageSubtitle = styled.h2`
  font-size: 1.2rem;
  font-weight: 700;
  color: #a8077d;
  font-family: 'Urbanist', sans-serif;
  margin-bottom: 20px;
  margin-top: -8px;

  @media (max-width: 480px) {
    font-size: 1.05rem;
  }
`;

export const SoftwarePageDescription = styled.p`
  font-size: clamp(0.92rem, 1vw, 1rem);
  font-family: 'Urbanist', sans-serif;
  line-height: 1.8;
  color: #302837;
  margin: 0;
`;

/* ---------------------- WRAPPER ---------------------- */
export const Wrapper = styled.div`
  width: 100%;
  padding: 3rem 6rem;
  display: flex;
  flex-direction: column;
  gap: 3rem;
  border-radius: clamp(12px, 0.8vw, 32px);
  background: rgba(43, 37, 52, 0.6);
  border: 1px solid rgba(154, 107, 255, 0.15);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);

  @media (max-width: 1200px) {
    padding: 2.5rem 3rem;
  }

  @media (max-width: 768px) {
    padding: 2rem 2rem;
  }

  @media (max-width: 480px) {
    padding: 1.5rem 1rem;
  }
`;

export const VendorCard = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

/* ---------------------- HEADINGS ---------------------- */
export const HeadingSection = styled.div`
  position: relative;
`;

export const BigNumber = styled.h1`
  font-size: 7rem;
  font-weight: 700;
  color: rgba(154, 107, 255, 0.15);
  line-height: 1;
  margin: 0;

  @media (max-width: 768px) {
    font-size: 5rem;
  }
  @media (max-width: 480px) {
    font-size: 3.5rem;
  }
`;

export const MainHeading = styled.h2`
  font-size: 2.6rem;
  font-weight: 700;
  color: #fff;
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 2rem;
  }
  @media (max-width: 480px) {
    font-size: 1.7rem;
  }
`;

/* ---------------------- BOX ROW ---------------------- */
export const BoxesRow = styled.div`
  display: flex;
  gap: 1.5rem;
  flex-wrap: wrap;

  @media (max-width: 900px) {
    flex-direction: column;
  }
`;

/* ---------------------- MAIN BOX ---------------------- */
export const MainBox = styled.div`
  flex: 1.4;
  min-width: 260px;
  background: rgba(43, 37, 52, 0.8);
  padding: 2rem;
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  align-items: start;
  backdrop-filter: blur(10px);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  border: 1px solid rgba(154, 107, 255, 0.15);

  &:hover {
    transform: translateY(-5px);
    background: rgba(60, 48, 75, 0.85);
    box-shadow: 0 12px 28px rgba(154, 107, 255, 0.15), 0 0 0 1px rgba(154, 107, 255, 0.2);
    border-color: rgba(154, 107, 255, 0.35);
  }
`;

/* ---------------------- LOGO BOX ---------------------- */
export const LogoBox = styled.div`
  width: 85px;
  height: 85px;
  background: rgba(154, 107, 255, 0.1);
  border: 1px solid rgba(154, 107, 255, 0.25);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 0.5rem;
  transition: 0.3s;
`;

export const LogoImage = styled.img`
  width: 85px;
  height: 85px;
  object-fit: contain;

  @media (max-width: 600px) {
    width: 55px;
    height: 55px;
  }
`;

/* ---------------------- SMALL BOX ---------------------- */
export const SmallBox = styled.div`
  flex: 1;
  min-width: 240px;
  background: rgba(43, 37, 52, 0.8);
  padding: 1.5rem;
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: visible;
  backdrop-filter: blur(8px);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  border: 1px solid rgba(154, 107, 255, 0.15);

  &:hover {
    transform: translateY(-5px);
    background: rgba(60, 48, 75, 0.85);
    box-shadow: 0 12px 28px rgba(154, 107, 255, 0.15), 0 0 0 1px rgba(154, 107, 255, 0.2);
    border-color: rgba(154, 107, 255, 0.35);
  }
`;

/* ---------------------- ICON ---------------------- */
export const IconWrapper = styled.div`
  position: absolute;
  top: 12px;
  left: 16px;
  width: 46px;
  height: 46px;
  background: rgba(154, 107, 255, 0.12);
  border: 1px solid rgba(154, 107, 255, 0.25);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.6rem;
  color: rgb(154, 107, 255);
`;

/* ---------------------- TEXT INSIDE BOXES ---------------------- */
export const BoxTitle = styled.h3`
  font-size: 1.2rem;
  font-weight: 700;
  margin-top: 3.3rem;
  margin-bottom: 0.8rem;
  color: #fff;
`;

export const BoxDescription = styled.p`
  color: #c4b8d8;
  font-size: 0.95rem;
  line-height: 1.5;
`;

/* ---------------------- BUTTON ---------------------- */
export const LearnButton = styled.button`
  margin-top: 1rem;
  background: linear-gradient(135deg, rgb(154, 107, 255) 0%, rgb(111, 66, 193) 100%);
  color: #fff;
  border: none;
  padding: 0.7rem 1.5rem;
  font-size: 0.95rem;
  border-radius: 8px;
  cursor: pointer;
  width: fit-content;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 4px 12px rgba(154, 107, 255, 0.25);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(154, 107, 255, 0.45);
    background: linear-gradient(135deg, rgb(170, 125, 255) 0%, rgb(130, 85, 210) 100%);
  }

  &:active {
    transform: translateY(0) scale(0.98);
  }
`;
