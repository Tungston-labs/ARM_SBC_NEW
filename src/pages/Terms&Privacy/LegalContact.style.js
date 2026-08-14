import styled from "styled-components";
import {
  Main,
  NavbarContainer,
  TermsContainer,
  TermsContent,
  TermsIntro,
  TermsItem,
  TermsTitle,
} from "./PrivacyPolicy.style";

export {
  Main,
  NavbarContainer,
  TermsContainer,
  TermsContent,
  TermsIntro,
  TermsItem,
  TermsTitle,
};

/* =========================
   LEGAL INFORMATION CARD
========================= */

export const LegalCard = styled.div`
  width: 100%;
  background: transparent;
  border: none;
  border-radius: 0;
  padding: 0;
  margin: 0 0 12px;
  box-sizing: border-box;
`;

/* =========================
   ENGLISH / ARABIC GRID
========================= */

export const LegalGrid = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: 20px;
  row-gap: 12px;
  box-sizing: border-box;

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
    row-gap: 12px;
  }
`;

/* =========================
   LABEL
========================= */

export const LegalLabel = styled.div`
  margin-bottom: 5px;

  color: #222222;
  font-family: 'Urbanist', sans-serif;
  font-size: 0.82rem;
  font-weight: 500;
  line-height: 1.3;

  @media (max-width: 760px) {
    font-size: 0.68rem;
  }
`;

/* =========================
   VALUE BOX
========================= */

export const LegalValue = styled.div`
  width: 100%;
  min-height: 28px;

  display: flex;
  align-items: center;

  padding: 6px 10px;

  box-sizing: border-box;

  border: 1px solid #e4e4e4;
  border-radius: 3px;

  background: #fafafa;

  color: #888888;

  font-family: 'Urbanist', sans-serif;
  font-size: 0.88rem;
  font-weight: 400;
  line-height: 1.4;

  overflow-wrap: break-word;

  @media (max-width: 760px) {
    font-size: 0.65rem;
    min-height: 32px;
  }
`;