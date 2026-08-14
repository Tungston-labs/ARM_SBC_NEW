import React from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import {
  BandSection,
  SectionInner,
  SectionKicker,
  SectionTitle,
  SectionText,
  SplitSection,
  ImagePanel,
  TextPanel,
  CheckGrid,
  CheckItem,
  PlatformsSection,
  PlatformsGrid,
  PlatformCard,
  WhySection,
  WhyCopy,
  WhyImage,
  WhyList,
  CtaSection,
  CtaButtons,
  CtaButton,
  CenterText,
} from "./AboutUs.style";

import softwareImage from "../../assets/main/software.svg";
import laptopImage from "../../assets/main/laptop.svg";
import backgroundOne from "../../assets/main/background.svg";
import backgroundTwo from "../../assets/main/bglap.svg";
import cubeIcon from "../../assets/main/cube.svg";
import whiteTick from "../../assets/main/whitetick.svg";
import doubleTick from "../../assets/main/doubletick.svg";

const softwarePortfolio = [
  "HR Management Software",
  "Industry-specific web & mobile applications",
  "Dashboard & Monitoring Systems",
  "Automation Control Software",
  "Satellite Link Budget Software",
  "Device Management Platforms",
  "Custom Business Applications",
  "Cloud, Local Server, & Hybrid Software Solutions",
];

const hardwarePortfolio = [
  "ARM-Based Single Board Computers",
  "Industrial Gateways",
  "Automation Controller Hardware",
  "RS-485, RS-232, CAN, Ethernet & wireless enabled devices",
  "KNX Interface Hardware",
  "Zigbee & Smart Home Gateway Hardware",
  "Custom PCB & Daughter Board Solutions",
  "Future gate motor & actuator control products",
];

const integrationEnvironments = [
  "Smart Home & Building Automation",
  "Industrial Monitoring & Control",
  "Automation Controller Hardware",
  "Telecom & Satellite Systems",
  "KNX Interface Hardware",
  "Energy & Utility Applications",
  "Security & Access Control Systems",
  "IoT & Edge Computing",
];

const whyArmSbc = [
  "UAE Registered Company Presence",
  "Experience With Embedded ARM Platforms",
  "Automation & Smart Building Focus",
  "Custom Hardware Development Capability",
  "Practical Approach to Real-world Deployments",
  "Growing Portfolio of Hardware Products & Platforms",
];

const AboutUs = () => {
  return (
    <>
      <BandSection $bg={backgroundOne}>
        <SectionInner>
          <SectionTitle>Hardware Solutions</SectionTitle>
          <SectionText>
            ARM-SBC designs and supplies ARM-based boards and embedded platforms
            for automation, control, industrial, telecom, and custom application
            environments. Our hardware products are developed with a focus on
            long-term reliability, practical integration, and flexible
            deployment — suitable for OEMs, system integrators, automation
            companies, and industrial solution providers.
          </SectionText>
        </SectionInner>
      </BandSection>

      <SplitSection>
        <ImagePanel>
          <img src={softwareImage} alt="Software automation illustration" />
        </ImagePanel>
        <TextPanel>
          <SectionTitle>Software Solutions</SectionTitle>
          <SectionKicker>
            Business, Automation &amp; Industry-Specific Software
          </SectionKicker>
          <SectionText>
            ARM-SBC develops software applications for business management,
            automation, technical calculation, monitoring, and industry-specific
            workflows built with a focus on usability, reliability, and
            practical deployment.
          </SectionText>
          <SectionKicker>Our software portfolio includes:</SectionKicker>
          <CheckGrid>
            {softwarePortfolio.map((item) => (
              <CheckItem key={item}>
                <img src={doubleTick} alt="" aria-hidden="true" />
                {item}
              </CheckItem>
            ))}
          </CheckGrid>
          <Link to="/software">
            <CtaButton>
              Explore Software <FiArrowUpRight />
            </CtaButton>
          </Link>
        </TextPanel>
      </SplitSection>

      <PlatformsSection>
        <CenterText>
          <SectionTitle>
            One Company. Multiple Technology Platforms
          </SectionTitle>
          <SectionText>
            ARM-SBC is built around a portfolio of embedded hardware, automation
            products, and custom technology solutions designed for system
            integrators, businesses, automation companies, telecom operators,
            industrial users, and technology developers who need dependable
            technology under one trusted brand.
          </SectionText>
          <SectionKicker>Our hardware portfolio includes:</SectionKicker>
        </CenterText>
        <PlatformsGrid>
          {hardwarePortfolio.map((item) => (
            <PlatformCard key={item}>
              <img src={cubeIcon} alt="" aria-hidden="true" />
              <span>{item}</span>
            </PlatformCard>
          ))}
        </PlatformsGrid>
        <CenterText>
          <SectionKicker>Built for Integration</SectionKicker>
        </CenterText>
        <PlatformsGrid>
          {integrationEnvironments.map((item) => (
            <PlatformCard key={item}>
              <img src={cubeIcon} alt="" aria-hidden="true" />
              <span>{item}</span>
            </PlatformCard>
          ))}
        </PlatformsGrid>
      </PlatformsSection>

      <WhySection $bg={backgroundTwo}>
        <WhyCopy>
          <SectionKicker>A Practical Technology Partner</SectionKicker>
          <SectionTitle>Why ARM-SBC?</SectionTitle>
          <SectionText>
            ARM-SBC combines hardware knowledge, automation experience, and
            embedded engineering expertise under one company. We understand that
            real projects need reliable design, proper integration, long-term
            support, and flexibility for future expansion.
          </SectionText>
          <SectionText>
            Our mission is to create technology that is useful, scalable, and
            ready for the field.
          </SectionText>
          <WhyList>
            {whyArmSbc.map((item) => (
              <CheckItem key={item}>
                <img src={whiteTick} alt="" aria-hidden="true" />
                {item}
              </CheckItem>
            ))}
          </WhyList>
        </WhyCopy>
      </WhySection>

      <CtaSection>
        <CenterText>
          <SectionTitle>Building the Future of Connected Systems</SectionTitle>
          <SectionText>
            ARM-SBC is evolving into a complete technology company with products
            across embedded hardware, automation, and smart control devices. As
            our portfolio grows, our focus remains the same: to deliver reliable
            technology that helps businesses, integrators, and industries build
            smarter systems.
          </SectionText>
          <CtaButtons>
            <Link to="/hardware">
              <CtaButton>
                Explore Hardware <FiArrowUpRight />
              </CtaButton>
            </Link>
            <Link to="/software">
              <CtaButton>
                Software &amp; Apps <FiArrowUpRight />
              </CtaButton>
            </Link>
            <Link to="/inquiry-page">
              <CtaButton>
                Enquiry <FiArrowUpRight />
              </CtaButton>
            </Link>
          </CtaButtons>
        </CenterText>
      </CtaSection>
    </>
  );
};

export default AboutUs;
