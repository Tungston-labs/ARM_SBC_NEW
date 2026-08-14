import React from "react";
import Navbar from "../../Components/Navbar/Navbar";
import Footer from "../../Components/Footer/Footer";
import SoftwareApps from "../Homepage/SoftwareApps";
import { NavbarContainer } from "./singleProduct.style";
import softwareImage from "../../assets/main/software2.svg";
import {
  SoftwarePageMain,
  SoftwarePageHero,
  SoftwarePageHeroContent,
  SoftwarePageHeroText,
  SoftwarePageHeroImage,
  SoftwarePageTitle,
  SoftwarePageSubtitle,
  SoftwarePageDescription,
} from "./Software.style";

const Software = () => {
  return (
    <SoftwarePageMain>
      <NavbarContainer>
        <Navbar />
      </NavbarContainer>

      <SoftwarePageHero>
        <SoftwarePageHeroContent>
          <SoftwarePageHeroText>
            <SoftwarePageTitle>Software Solutions</SoftwarePageTitle>
            <SoftwarePageSubtitle>
              Business, Automation &amp; Industry-Specific Software
            </SoftwarePageSubtitle>
            <SoftwarePageDescription>
              ARM-SBC is expanding beyond hardware into software platforms that
              solve real operational problems for businesses and industries.
              
              Our software division develops applications for business
              management, automation, technical calculation, monitoring, and
              industry-specific workflows.
              We design software with a focus on usability, reliability, and
              practical deployment. Whether the requirement is internal business
              management or a specialized technical platform, ARM-SBC can
              deliver software that fits the workflow.
            </SoftwarePageDescription>
          </SoftwarePageHeroText>
          <SoftwarePageHeroImage>
            <img
              src={softwareImage}
              alt="ARM-SBC software portfolio illustration"
            />
          </SoftwarePageHeroImage>
        </SoftwarePageHeroContent>
      </SoftwarePageHero>

      <SoftwareApps />
      <Footer />
    </SoftwarePageMain>
  );
};

export default Software;
