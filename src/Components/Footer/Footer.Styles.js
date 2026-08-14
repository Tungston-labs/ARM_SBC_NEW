import styled from "styled-components";

export const FooterContainer = styled.footer`
  background: #151515;
  color: #fff;
  padding: 3rem 2rem 0;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;


  @media (max-width: 900px) {
    background: #2f2f2f;
  }

  @media (min-width: 3840px) {
    padding: 6rem 12rem;
    font-size: 1.5rem;
  }

  @media (min-width: 7680px) {
    font-size: 2rem;
    padding: 8rem 16rem;
  }
`;

export const LogoSection = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem; 
  margin-bottom: 0.5rem;

  @media (max-width: 900px) {
    gap: 0.5rem;
   margin-bottom: 0.2rem;
  }

  @media (min-width: 901px) and (max-width: 1200px) {
    gap: 0.6rem;
   margin-bottom: 2rem;
  }

  @media (min-width: 1201px) and (max-width: 1920px) {
    gap: 0.7rem;
   margin-bottom: 2rem;
  }

  @media (min-width: 1921px) and (max-width: 3840px) {
    gap: 0.8rem;
   margin-bottom: 3rem;
  }

  @media (min-width: 3841px) and (max-width: 7680px) {
    gap: 0.9rem;
   margin-bottom: 3rem;
  }


`;

export const Logo = styled.img`
  width: 92px;
  height: auto;
  object-fit: contain;

  @media (max-width: 900px) {
    width: 7rem;
  }

  @media (min-width: 901px) and (max-width: 1200px) {
    width: 8rem;
  }

  @media (min-width: 1201px) and (max-width: 1920px) {
    width: 8.5rem;
  }

  @media (min-width: 1921px) and (max-width: 3840px) {
    width: 18rem;
  }

  @media (min-width: 3841px) and (max-width: 7680px) {
    width: 20rem;
  }

 
`;



export const Heading = styled.h3`
  font-size: 1.35rem;
  font-weight: bold;
  margin: 0 0 0.5rem;
  font-family: 'Urbanist', sans-serif;
    color: #fff;

  @media (min-width: 600px) {
    font-size: 1.5rem;
  }

  @media (min-width: 900px) {
    font-size: 1.8rem;
  }

  @media (min-width: 1200px) {
    font-size: 1.45rem;
  }
 @media (min-width: 1440px) {
    font-size: 1.55rem;
  }
  @media (min-width: 1920px) {
    font-size: 2.8rem;
  }

  @media (min-width: 3840px) {
    font-size: 3rem;
  }

  @media (min-width: 7680px) {
    font-size: 3.2rem;
  }
`;


export const Subtitle = styled.p`
  font-family: 'Urbanist', sans-serif;
  opacity: 0.8;
  margin-bottom: 1.5rem;
  text-align: center;
  max-width: 70%;
  line-height: 1.7;
    color: #fff;

  /* Extra small screens (mobile) */
  @media (max-width: 600px) {
    font-size: 0.8rem;
    max-width: 90%;
  }

  /* Small screens (tablet) */
  @media (min-width: 601px) and (max-width: 900px) {
    font-size: 0.9rem;
   
  }

  /* Medium screens (desktop) */
  @media (min-width: 901px) and (max-width: 1200px) {
    font-size: 1rem;
   
  }

  /* Large screens */
  @media (min-width: 1201px) and (max-width: 1920px) {
    font-size: 1rem;
   
  }

  /* Extra large screens (4K) */
  @media (min-width: 1921px) and (max-width: 3840px) {
    font-size: 1.2rem;

  }

  /* Ultra large screens (8K) */
  @media (min-width: 3841px) {
    font-size: 2rem;

  }
`;


export const SocialIcons = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
`;

export const Icon = styled.a`
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.5);
  color: #ffffff;
  font-size: 1rem;
  width: 56px;
  height: 56px;
  padding: 0;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;

  &:hover {
    border: 1px solid #a8077d;
    color: #fff;
    box-shadow: 0 6px 16px #a8077d;
    background: rgba(154, 107, 255, 0.25);
  }


  @media (max-width: 600px) {
    font-size: 1.2rem;
    padding: 0.6rem;
  }


  @media (min-width: 601px) and (max-width: 900px) {
    font-size: 1.3rem;
    padding: 0.7rem;
  }


  @media (min-width: 901px) and (max-width: 1920px) {
    font-size: 1.5rem;
    padding: 0.8rem;
  }


  @media (min-width: 1921px) and (max-width: 3840px) {
    font-size: 3rem;
    padding: 1rem;
  }


  @media (min-width: 3841px) {
    font-size: 4rem;
    padding: 1.2rem;
  }
`;


export const BottomBar = styled.div`
  border-top: 0;
  padding: 0.85rem clamp(1rem, 4vw, 4rem);
  margin-top: 1rem;
  background: #a8077d;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  width: calc(100% + 4rem);

  @media (min-width: 768px) {
    flex-direction: row;
    justify-content: space-between;
  }
`;

export const Links = styled.div`
  display: flex;
  gap: 1.5rem; 
color: #FFFFFF;
  a {
    color: #fff;
    text-decoration: none;
    /* opacity: 0.8; */
    font-size: 0.85rem; 

    &:hover {
      opacity: 1;
      text-decoration: underline;
    }
    @media (min-width: 768px) {
      font-size: 0.9rem;
    }

    @media (min-width: 1200px) {
      font-size: 1rem;
    }

    @media (min-width: 1920px) {
      font-size: 1.2rem;
    }

    @media (min-width: 3840px) {
      font-size: 1.2rem;
    }

    @media (min-width: 7680px) {
      font-size: 1.4rem;
    }
  }
  @media (min-width: 768px) {
    gap: 2rem;
  }

  @media (min-width: 1200px) {
    gap: 3rem;
  }

  @media (min-width: 1920px) {
    gap: 4rem;
  }

  @media (min-width: 3840px) {
    gap: 5rem;
  }

  @media (min-width: 7680px) {
    gap: 2.5rem;
  }

  @media (max-width: 640px) {
    flex-wrap: wrap;
    justify-content: center;
    gap: 1rem;
  }
`;

export const CopyRight = styled.p`
  font-size: 0.8rem;
  /* opacity: 0.7; */
  text-align: center;
color: #FFFFFF;
  @media (min-width: 768px) {
    font-size: 0.9rem;
  }

  @media (min-width: 1200px) {
    font-size: 1rem;
  }

  @media (min-width: 1920px) {
    font-size: 1.1rem;
  }

  @media (min-width: 3840px) {
    font-size: 1.2rem;
  }

  @media (min-width: 7680px) {
    font-size: 1.4rem;
  }
`;
