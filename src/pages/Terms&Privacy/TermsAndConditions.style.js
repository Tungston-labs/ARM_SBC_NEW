import styled from "styled-components";

export const Main = styled.div`
  width: 100%;
  min-height: 100vh;
  background: #ffffff;
  color: #111111;
  margin: 0;
  padding: 0;
  box-sizing: border-box;
`;

export const NavbarContainer = styled.div`
  width: 100%;
  background: #151515;
  color: #ffffff;
  margin: 0;
  padding: 0;
  box-sizing: border-box;
`;

export const TermsContainer = styled.section`
  width: calc(100% - 64px);
  max-width: 1600px;

  margin: 38px auto 190px;

  padding: 0;

  background: #ffffff;
  color: #111111;

  display: flex;
  flex-direction: column;
  align-items: flex-start;

  text-align: left;

  box-sizing: border-box;

  @media (max-width: 900px) {
    width: calc(100% - 40px);
    margin: 32px auto 100px;
  }

  @media (max-width: 600px) {
    width: calc(100% - 24px);
    margin: 25px auto 70px;
  }
`;

export const TermsTitle = styled.h2`
  margin: 0 0 5px;

  font-family: 'Urbanist', sans-serif;
  font-size: 1.25rem;
  font-weight: 500;
  line-height: 1.3;

  text-align: left;

  color: #111111;

  @media (max-width: 600px) {
    font-size: 1.15rem;
  }
`;

export const TermsIntro = styled.p`
  margin: 0 0 8px;

  font-family: 'Urbanist', sans-serif;
  font-size: 0.92rem;
  font-weight: 600;

  line-height: 1.5;

  text-align: left;

  color: #e0009a;

  @media (max-width: 600px) {
    font-size: 0.65rem;
  }
`;

export const TermsContent = styled.div`
  width: 100%;

  font-family: 'Urbanist', sans-serif;

  font-size: 0.62rem;
  line-height: 1.5;

  color: #222222;

  box-sizing: border-box;
`;

export const TermsItem = styled.p`
  position: relative;

  margin: 0;

  padding: 7px 10px 7px 27px;

  font-family: 'Urbanist', sans-serif;

  font-size: 0.85rem;
  font-weight: 400;

  line-height: 1.5;

  text-align: left;

  color: #222222;

  box-sizing: border-box;

  &::before {
    content: "✓";

    position: absolute;

    left: 1px;
    top: 50%;

    transform: translateY(-50%);

    width: 11px;
    height: 11px;

    display: flex;
    align-items: center;
    justify-content: center;

    border: 1px solid #e0009a;
    border-radius: 50%;

    background: #ffffff;

    color: #e0009a;

    font-size: 7px;
    font-weight: 700;

    line-height: 1;
  }

  strong {
    color: #222222;
    font-weight: 500;
  }

  @media (max-width: 900px) {
    font-size: 0.65rem;
    line-height: 1.55;
  }

  @media (max-width: 600px) {
    font-size: 0.65rem;
    padding-left: 27px;
    padding-top: 8px;
    padding-bottom: 8px;
  }
`;