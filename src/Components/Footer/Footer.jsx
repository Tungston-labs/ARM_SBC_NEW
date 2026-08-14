import React from "react";
import {
  FooterContainer,
  LogoSection,
  Logo,
  Heading,
  Subtitle,
  SocialIcons,
  Icon,
  BottomBar,
  Links,
  CopyRight,
} from "./Footer.Styles";

import {
  FaWhatsapp,
  FaInstagram,
  FaLinkedin,
  FaFacebook,
} from "react-icons/fa";
import logo from "../../assets/main/logo.svg";

const Footer = () => {
  return (
    <FooterContainer>
      <LogoSection>
        <Logo src={logo} alt="ARM SBC Logo" />
      </LogoSection>

      <Subtitle>
        ARM-SBC is a UAE-registered technology company building practical,
        reliable, and scalable solutions for modern industries. What started as
        a company focused on ARM-based embedded boards has now grown into a
        wider technology platform covering hardware, automation, industrial
        applications, and smart infrastructure products.
      </Subtitle>

      <SocialIcons>
        <Icon href="#">
          <FaWhatsapp />
        </Icon>
        <Icon href="#">
          <FaInstagram />
        </Icon>
        <Icon href="#">
          <FaLinkedin />
        </Icon>
        <Icon href="#">
          <FaFacebook />
        </Icon>
      </SocialIcons>
      <BottomBar>
        <CopyRight>
          © Copyright 2026. ARM-SBC. Designed by Tungston Labs.
        </CopyRight>
        <Links>
          <a href="/terms">Terms & Conditions</a>
          <a href="/privacy">Privacy Policy</a>
          <a href="/legal">Legal & Contact</a>
        </Links>
      </BottomBar>
    </FooterContainer>
  );
};

export default Footer;
