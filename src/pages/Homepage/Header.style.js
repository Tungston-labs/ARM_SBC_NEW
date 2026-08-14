import styled from "styled-components";
import { circuitBackground } from "../../styles/circuitBackground";

const magenta = "#a8077d";
const ink = "#141018";

export const Main = styled.div`
  min-height: 100vh;
  color: ${ink};
  ${circuitBackground()}
`;

export const HeaderWrapper = styled.section`
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(320px, 1.1fr);
  align-items: center;
  gap: clamp(2rem, 5vw, 6rem);
  margin: 0 auto;
  padding: clamp(4.5rem, 8vw, 8rem) clamp(1.25rem, 5.4vw, 5rem) clamp(3rem, 6vw, 5rem);
  overflow: hidden;

  @media (min-width: 1500px) {
    grid-template-columns: minmax(460px, 0.82fr) minmax(640px, 1.18fr);
    padding-left: clamp(5rem, 7vw, 7rem);
    padding-right: clamp(5rem, 7vw, 7rem);
  }

  @media (max-width: 920px) {
    grid-template-columns: 1fr;
    padding-top: 3rem;
    text-align: center;
  }
`;

export const Content = styled.div`
  position: relative;
  z-index: 2;
  @media (max-width: 920px) {
    max-width: 760px;
    margin: 0 auto;
  }
`;

export const HeroBadge = styled.p`
  margin: 0 0 0.8rem;
  color: ${magenta};
  font-family: 'Urbanist', sans-serif;
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
`;

export const Title = styled.h1`
  max-width: 1200px;
  margin: 0 0 1rem;
  color: #050505;
  font-family: 'Urbanist', sans-serif;
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 800;
  line-height: 0.98;

  @media (max-width: 920px) {
    max-width: none;
  }

  @media (max-width: 520px) {
    font-size: clamp(2rem, 12vw, 3rem);
  }
`;

export const Description = styled.p`
  max-width: 620px;
  margin: 0 0 1.75rem;
  color: #000000;
  font-family: 'Urbanist', sans-serif;
  font-size: clamp(0.95rem, 1.4vw, 1.08rem);
  line-height: 1.75;
`;

export const ButtonGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.9rem;

  a {
    text-decoration: none;
  }

  @media (max-width: 920px) {
    justify-content: center;
  }
`;

const buttonBase = `
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  min-height: 44px;
  padding: 0.78rem 1.25rem;
  border-radius: 3px;
  font-family: 'Urbanist', sans-serif;
  font-size: 0.86rem;
  font-weight: 400;
  line-height: 1;
  text-transform: uppercase;
  cursor: pointer;
  transition: transform 0.2s ease, background 0.2s ease, color 0.2s ease;

  &:hover {
    transform: translateY(-2px);
  }
`;

export const ExploreButton = styled.span`
  ${buttonBase}
  background: ${magenta};
  color: #ffffff;

  &:hover,
  &:active {
    background: #000;
  }
`;

export const ExploreButtonOutline = styled.span`
  ${buttonBase}
  background: #000;
  color: #ffffff;

  &:hover,
  &:active {
    background: ${magenta};
  }
`;

export const StatsRow = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
  margin-top: 2rem;

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
  }
`;

export const StatItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.85rem;
  min-height: 68px;
  padding: 0.9rem 1rem;
  background: #F8F8FD33;
  border: 1px solid #ece8ef;
  box-shadow: 0 12px 28px rgba(30, 25, 36, 0.07);

  img {
    width: 26px;
    height: 26px;
    flex: 0 0 auto;
  }

  span {
    display: grid;
    gap: 0.15rem;
    color: #3c3542;
    font-family: 'Urbanist', sans-serif;
    font-size: 0.78rem;
    line-height: 1.25;
    text-align: left;
  }

  strong {
    color: #19131d;
    font-size: 0.9rem;
    font-weight: 800;
  }
`;

export const HeroImageWrapper = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: clamp(300px, 38vw, 560px);

  @media (max-width: 920px) {
    min-height: auto;
  }
`;

export const HeroImageStage = styled.div`
  position: relative;
  width: min(100%, 720px);
  aspect-ratio: 1.15;
`;

export const HeroImage = styled.img`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
  transform: rotate(-10deg);
  filter: drop-shadow(0 34px 34px rgba(22, 18, 26, 0.2));
  opacity: 0;
  animation: heroFrameCycle 15s ease-in-out infinite;
  animation-delay: ${({ $index = 0 }) => `${$index * 3}s`};
  will-change: opacity, transform;

  @media (max-width: 920px) {
    transform: rotate(-7deg);
  }

  @keyframes heroFrameCycle {
    0%,
    16% {
      opacity: 0;
      transform: rotate(-10deg) translateY(14px) scale(0.98);
    }

    22%,
    36% {
      opacity: 1;
      transform: rotate(-10deg) translateY(0) scale(1);
    }

    42%,
    100% {
      opacity: 0;
      transform: rotate(-10deg) translateY(-12px) scale(1.015);
    }
  }
`;

export const AccentDot = styled.span`
  position: absolute;
  width: clamp(9px, 1vw, 16px);
  height: clamp(9px, 1vw, 16px);
  border-radius: 50%;
  background: ${magenta};

  &.dot-one {
    right: 3%;
    top: 35%;
  }

  &.dot-two {
    left: 5%;
    bottom: 12%;
  }

  &.dot-three {
    left: 56%;
    bottom: 13%;
  }

  @media (max-width: 920px) {
    opacity: 0.45;
  }
`;
