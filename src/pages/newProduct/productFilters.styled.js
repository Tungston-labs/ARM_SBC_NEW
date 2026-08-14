import styled from "styled-components";

export const FilterWrapper = styled.div`
  background: rgb(43, 37, 52);
  border: 1px solid rgba(154, 107, 255, 0.25);
  padding: 20px;
  margin-bottom: 20px;
  border-radius: 12px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);

  h3 {
    margin: 0 0 15px;
    font-size: 20px;
    font-weight: 600;
    color: #fff;
  }
`;

export const FilterRow = styled.div`
  display: flex;
  align-items: flex-end;
  gap: 20px;
  flex-wrap: wrap;
`;

export const Label = styled.label`
  font-size: 14px;
  margin-bottom: 5px;
  display: block;
  color: #ffffff;
  font-weight: 500;
`;

export const Select = styled.select`
  width: 160px;
  padding: 10px;
  border-radius: 8px;
  border: 1px solid rgba(154, 107, 255, 0.3);
  background: rgb(23, 11, 39);
  color: #fff;
  font-size: 14px;

  &:focus {
    outline: none;
    border-color: rgb(154, 107, 255);
    box-shadow: 0 0 12px rgba(154, 107, 255, 0.3);
  }
`;

export const Input = styled.input`
  width: 160px;
  padding: 10px;
  border-radius: 8px;
  border: 1px solid rgba(154, 107, 255, 0.3);
  background: rgb(23, 11, 39);
  color: #fff;
  font-size: 14px;

  &:focus {
    outline: none;
    border-color: rgb(154, 107, 255);
    box-shadow: 0 0 12px rgba(154, 107, 255, 0.3);
  }
`;

export const ApplyButton = styled.button`
  padding: 12px 22px;
  background: linear-gradient(135deg, rgb(154, 107, 255) 0%, rgb(111, 66, 193) 100%);
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 15px;
  font-weight: 600;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(154, 107, 255, 0.3);

  &:hover {
    background: linear-gradient(135deg, rgb(170, 125, 255) 0%, rgb(130, 85, 210) 100%);
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(154, 107, 255, 0.45);
  }
`;

