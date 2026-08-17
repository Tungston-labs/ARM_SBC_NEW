import styled from "styled-components";
import { circuitBackground } from "../../styles/circuitBackground";

const magenta = "#a8077d";
const text = "#221b27";
const muted = "#5b5260";

export const SectionInner = styled.div`
  width: min(100%, 1320px);
  margin: 0 auto;
  text-align: center;
`;

export const SectionKicker = styled.p`
  margin: 0 0 0.7rem;
  color: ${text};
  font-family: 'Urbanist', sans-serif;
  font-size: 0.9rem;
  font-weight: 800;
  @media (min-width: 1024px) and (max-width: 1439px) {
  font-size: 0.8rem;
}
`;

export const SectionTitle = styled.h2`
  margin: 0 0 1rem;
  color: ${text};
  font-family: 'Urbanist', sans-serif;
  font-size: clamp(1.65rem, 3.2vw, 2rem);
  font-weight: 500;
  line-height: 1.12;

`;

export const SectionText = styled.p`
  color: ${muted};
  font-family: 'Urbanist', sans-serif;
  font-size: clamp(0.95rem, 1.25vw, 1.04rem);
  line-height: 1.8;
  
`;

export const BandSection = styled.section`
  padding: clamp(3rem, 6vw, 5rem) 1.25rem;
  color: #ffffff;
  background-color: ${magenta};
  background-image: ${({ $bg }) => ` url(${$bg})`};
  background-position: center;
  background-size: cover;

  ${SectionTitle},
  ${SectionText} {
    color: #ffffff;
  }
`;

export const SplitSection = styled.section`
  display: grid;
  grid-template-columns: minmax(280px, 0.82fr) minmax(0, 1fr);
  gap: clamp(2rem, 5vw, 5rem);
  align-items: center;
  margin: 0 auto;
  padding: clamp(4rem, 7vw, 7rem) clamp(1.25rem, 5.4vw, 5rem);
  background: #ffffff;

  @media (min-width: 1500px) {
    padding-left: clamp(5rem, 7vw, 7rem);
    padding-right: clamp(5rem, 7vw, 7rem);
  }

  @media (max-width: 880px) {
    grid-template-columns: 1fr;
    text-align: center;
  }
`;

export const ImagePanel = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 320px;

  img {
    width: min(100%, 480px);
    aspect-ratio: 1;
    object-fit: contain;
    display: block;
  }

  @media (max-width: 520px) {
    min-height: 220px;
  }
`;

export const TextPanel = styled.div`
  a {
    display: inline-flex;
    margin-top: 1rem;
    text-decoration: none;
  }
`;

export const CheckGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.9rem 1.4rem;
  margin-top: 1rem;

  @media (max-width: 680px) {
    grid-template-columns: 1fr;
  }
`;

export const CheckItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 0.55rem;
  color: #302837;
  font-family: 'Urbanist', sans-serif;
  font-size: 0.95rem;
  line-height: 1.85;
  text-align: left;
  
  img {
    width: 19px;
    height: 19px;
    margin-top: 0.1rem;
    flex: 0 0 auto;
    color: #fff
  }
`;

export const PlatformsSection = styled.section`
  padding: clamp(4rem, 7vw, 7rem) clamp(1.25rem, 5vw, 4rem);
  background-color: #F0EFF5;
`;

export const CenterText = styled.div`
  width: min(100%, 1100px);
  margin: 0 auto 2rem;
  text-align: center;
`;
export const CheckWhyItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 0.55rem;
  font-family: 'Urbanist', sans-serif;
  font-size: 0.95rem;
  line-height: 1.85;
  text-align: left;
  
  img {
    width: 19px;
    height: 19px;
    margin-top: 0.1rem;
    flex: 0 0 auto;
    color: #fff
  }
  @media (min-width: 1024px) and (max-width: 1439px) {
  font-size: 0.85rem;
    line-height: 1.05;
}
`;
export const PlatformsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1rem;
  width: min(100%, 1440px);
  margin: 1.4rem auto 3rem;

  @media (max-width: 1020px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`;

export const PlatformCard = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  min-height: 82px;
  padding: 1rem 1.1rem;
  background: #ffffff;
  border: 1px solid #ece8ef;
  box-shadow: 0 14px 28px rgba(31, 25, 38, 0.08);

  img {
    width: 34px;
    height: 34px;
    flex: 0 0 auto;
  }

  span {
    color: ${text};
    font-family: 'Urbanist', sans-serif;
    font-size: 0.9rem;
    line-height: 1.35;
  }
   &:hover,
  &:active {
    background: #A8077D1A;
  }
`;

export const WhySection = styled.section`
  display: grid;
  grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
  gap: clamp(1.5rem, 4vw, 4rem);
  align-items: center;

  min-height: clamp(720px, 34vw, 720px);

  padding: clamp(4rem, 7vw, 7rem)
    clamp(1.25rem, 4vw, 4rem) 0;

  background-image: ${({ $bg }) => `url(${$bg})`};

  /* IMPORTANT */
  background-size: 100% auto;
  background-repeat: no-repeat;
  padding-top: 2rem;
  overflow: hidden;
  box-sizing: border-box;

  ${SectionKicker},
  ${SectionTitle},
  ${SectionText},
  ${CheckItem} {
    color: #ffffff;
  }

  @media (max-width: 1200px) {
    grid-template-columns: 1fr 1fr;
    gap: 2rem;

    padding-left: 2.5rem;
    padding-right: 2.5rem;
  min-height: clamp(520px, 34vw, 520px);

    background-size: 100% auto;
  }

  @media (max-width: 900px) {
    grid-template-columns: 1fr;

    padding: 4rem 1.5rem 3rem;

    background-size: auto 100%;
  }
`;

export const WhyCopy = styled.div`
  width: 100%;
  max-width: 640px;
  align-self: center;
  padding-bottom: clamp(4rem, 7vw, 7rem);
  box-sizing: border-box;
  margin-left: 2rem;
  @media (max-width: 900px) {
    max-width: 700px;
    margin: 0 auto;
    padding-bottom: 2rem;
  }
`;

export const WhyImage = styled.div`
  width: 100%;
  min-width: 0;

  display: flex;
  justify-content: center;
  align-items: flex-end;

  overflow: visible;

  img {
    display: block;
    width: 100%;
    max-width: 700px;
    height: auto;
    aspect-ratio: 1.45;
    object-fit: contain;

    filter: drop-shadow(0 28px 28px rgba(28, 10, 34, 0.28));
  }

  @media (max-width: 1200px) {
    img {
      max-width: 600px;
    }
  }

  @media (max-width: 900px) {
    min-height: 280px;

    img {
      width: min(100%, 620px);
      max-width: 620px;
    }
  }
`;

export const WhyList = styled.div`
  display: grid;
  gap: 0.85rem;
  margin-top: 1.5rem;
  @media (min-width: 1024px) and (max-width: 1439px) {
  gap: 0.55rem;
    margin-top: 0;

}
`;

export const CtaSection = styled.section`
  position: relative;
  padding: clamp(3.5rem, 6vw, 5rem) 1.25rem;
  background: #ffffff;
  overflow: hidden;

  &::before,
  &::after {
    content: "";
    position: absolute;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: ${magenta};
  }

  &::before {
    left: 4%;
    top: 30%;
  }

  &::after {
    right: 8%;
    bottom: 28%;
  }
`;

export const CtaButtons = styled.div`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.9rem;
  margin-top: 1.5rem;

  a {
    text-decoration: none;
  }
`;

const ctaBase = `
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  min-height: 42px;
  padding: 0.76rem 1.15rem;
  border-radius: 3px;
  font-family: 'Urbanist', sans-serif;
  font-size: 0.82rem;
  font-weight: 500;
  line-height: 1;
  text-transform: uppercase;
  cursor: pointer;
  transition: transform 0.2s ease, opacity 0.2s ease;

  &:hover {
    transform: translateY(-2px);
  }
`;

export const CtaButton = styled.span`
  ${ctaBase}
  background: #000;
  color: #ffffff;
&:hover,
  &:active {
    background: ${magenta};
  }
`;


