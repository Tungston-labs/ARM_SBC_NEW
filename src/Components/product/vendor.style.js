import styled from "styled-components";

export const VendorsContainer = styled.div`
  width: 100%;
  padding: 2rem;
  display: flex;
  justify-content: center;
`;

export const VendorGrid = styled.div`
  display: flex;
  gap: 1.5rem;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 1rem;
  }
`;

export const VendorCard = styled.div`
  width: 220px;
  height: 110px;
  border-radius: 22px;

  /* ★ GLASSY 3D EFFECT LIKE YOUR IMAGE ★ */
  background: rgba(255, 255, 255, 0.16);
  backdrop-filter: blur(18px);

  /* Outer Glow + Shadow */
  box-shadow:
    8px 8px 20px rgba(95, 91, 92, 0.02),
    -8px -8px 20px rgba(61, 61, 61, 0.7);

  /* Inner highlight */
  border: 1px solid rgba(255, 255, 255, 0.4);
  position: relative;

  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  transition: 0.25s;

  &:hover {
    transform: translateY(-6px);
    box-shadow:
      10px 10px 26px rgba(59, 56, 57, 0),
      -8px -8px 22px rgba(22, 21, 21, 0.8);
  }
`;

export const VendorImage = styled.img`
  width: 200px;
  height: 200px;
  object-fit: contain;
  margin-bottom: 0.4rem;
`;

export const VendorTitle = styled.h3`
  font-size: 1rem;
  font-weight: 600;
  color: #ffffff;
  font-family: 'Urbanist', sans-serif;
`;
