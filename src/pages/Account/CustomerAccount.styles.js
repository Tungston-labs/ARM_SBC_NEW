import styled from "styled-components";
export const AccountShell = styled.div`
  min-height: 100vh;
  color: #141018;
  padding: 0 0 64px;
  background: #ffffff;
`;

export const AccountCard = styled.div`
  margin: clamp(2.2rem, 4vw, 4rem) clamp(1.5rem, 4.8vw, 5rem) 0;
  background: #ffffff;
  border: 0;
  border-radius: 0;
  padding: 0;
  box-shadow: none;
`;

export const HeaderRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  margin-bottom: 24px;

  @media (max-width: 700px) {
    flex-direction: column;
  }
`;

export const TitleBlock = styled.div`
  h1 {
    margin: 0;
    font-size: clamp(24px, 2vw, 34px);
    line-height: 1.15;
  }

  p {
    margin: 8px 0 0;
    color: #4c4450;
    font-size: 14px;
  }
`;

export const Section = styled.section`
  border-top: 1px solid #f0e6ee;
  padding-top: 22px;
  margin-top: 22px;
  background-color: #A8077D05;
  h2 {
    margin: 0 0 16px;
    font-size: 20px;
    color: #a8077d;
  }
`;

export const DetailsPanel = styled.details`
  border: 1px solid #a8077d;
  border-radius: 3px;
  margin-top: 22px;
  padding: 0 clamp(1.2rem, 2vw, 1.8rem);

  &[open] {
    padding-bottom: clamp(1.2rem, 2vw, 1.8rem);
  }
`;

export const DetailsSummary = styled.summary`
  align-items: center;
  color: #141018;
  cursor: pointer;
  display: flex;
  font-size: 20px;
  font-weight: 800;
  justify-content: space-between;
  list-style: none;
  padding: 16px 0;

  &::-webkit-details-marker {
    display: none;
  }

  &::after {
    content: "+";
    color: #141018;
    font-size: 22px;
  }

  ${DetailsPanel}[open] &::after {
    content: "-";
  }
`;

export const InlineActions = styled.div`
  display: flex;
  gap: 10px;
  justify-content: flex-end;
  margin: 0 0 16px;

  @media (max-width: 520px) {
    justify-content: stretch;

    button {
      flex: 1;
    }
  }
`;

export const FormGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
  }
`;

export const Field = styled.label`
  display: flex;
  flex-direction: column;
  gap: 7px;
  color: #141018;
  font-weight: 600;
  font-size: 14px;
`;

const fieldSurface = `
  width: 100%;
  border: 1px solid #eee6ee;
  border-radius: 2px;
  background: #fff;
  color: #141018;
  padding: 10px 12px;
  font: inherit;
  outline: none;

  &:focus {
    border-color: #a8077d;
    box-shadow: 0 0 0 3px rgba(168, 7, 125, 0.08);
  }
`;

export const Input = styled.input`
  ${fieldSurface}
`;

export const Select = styled.select`
  ${fieldSurface}
`;

export const TextArea = styled.textarea`
  ${fieldSurface}
  min-height: 118px;
  resize: vertical;
`;

export const AddressPanel = styled.div`
  border: 0;
  border-radius: 0;
  padding: 16px;
  background: #fbf8fb;

  h3 {
    margin: 0 0 14px;
    font-size: 16px;
    color: #a8077d;
  }
`;

export const PhoneRow = styled.div`
  display: grid;
  grid-template-columns: 170px 1fr;
  gap: 10px;

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`;

export const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 24px;

  @media (max-width: 520px) {
    flex-direction: column;
    align-items: stretch;
  }
`;

export const Button = styled.button`
  border: 0;
  border-radius: 2px;
  background: #a8077d;
  color: #fff;
  font-weight: 700;
  padding: 12px 22px;
  cursor: pointer;

  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
    background: #5c5664;
  }
`;

export const StatusText = styled.p`
  margin: 0;
  color: ${(props) => (props.error ? "#b42318" : "#16803a")};
  font-size: 14px;
`;

export const OrderList = styled.div`
  display: grid;
  gap: 14px;
`;

export const OrderCard = styled.article`
  border: 1px solid ${(props) => (props.$highlight ? "#a8077d" : "#f0e6ee")};
  border-radius: 3px;
  background: #ffffff;
  box-shadow: ${(props) => (props.$highlight ? "0 0 0 3px rgba(168, 7, 125, 0.08)" : "none")};
  padding: 16px;
`;

export const OrderHeader = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 16px;
  align-items: flex-start;
  margin-bottom: 12px;

  h3 {
    margin: 0;
    font-size: 17px;
  }

  p {
    margin: 5px 0 0;
    color: #5b5260;
    font-size: 13px;
  }

  @media (max-width: 640px) {
    flex-direction: column;
  }
`;

export const StatusBadge = styled.span`
  border-radius: 999px;
  background: #fbf8fb;
  color: #a8077d;
  display: inline-flex;
  font-size: 12px;
  font-weight: 800;
  padding: 7px 10px;
  text-transform: capitalize;
`;

export const OrderMetaGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
  margin: 12px 0;

  @media (max-width: 820px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`;

export const OrderMeta = styled.div`
  background: #fbf8fb;
  border: 1px solid #f0e6ee;
  border-radius: 3px;
  padding: 10px;

  span {
    display: block;
    color: #5b5260;
    font-size: 12px;
    margin-bottom: 5px;
  }

  strong {
    color: #141018;
    font-size: 14px;
  }
`;

export const OrderItems = styled.ul`
  list-style: none;
  padding: 0;
  margin: 12px 0 0;
  display: grid;
  gap: 8px;

  li {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    color: #141018;
    border-top: 1px solid #f0e6ee;
    padding-top: 8px;
  }
`;
export const EditIconButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;

  margin-left: 6px;
  padding: 0;
  border: 0;
  background: transparent;

  color: #141018;
  cursor: pointer;

  svg {
    width: 14px;
    height: 14px;
    stroke-width: 1.8;
  }

  &:hover {
    color: #a8077d;
  }

  &:focus {
    outline: none;
  }
`;