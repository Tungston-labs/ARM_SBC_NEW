import React from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import Navbar from "../../Components/Navbar/Navbar";
import Footer from "../../Components/Footer/Footer";
import AboutUs from "./AboutUs";
import { NavbarContainer } from "../product/singleProduct.style";
import frameOne from "../../assets/main/frame1.svg";
import frameTwo from "../../assets/main/frame2.svg";
import frameThree from "../../assets/main/frame3.svg";
import frameFour from "../../assets/main/frame4.svg";
import frameFive from "../../assets/main/frame5.svg";
import tickIcon from "../../assets/main/icontick.svg";
import {
  HeaderWrapper,
  Content,
  Title,
  Description,
  ExploreButton,
  ExploreButtonOutline,
  Main,
  HeroImageWrapper,
  HeroImage,
  HeroImageStage,
  HeroBadge,
  ButtonGroup,
  StatsRow,
  StatItem,
  AccentDot,
} from "./Header.style";

const stats = [
  ["ARM+", "Embedded Platforms"],
  ["UAE", "Registered Company"],
  ["4+", "Software Platforms"],
];

const heroFrames = [frameOne, frameTwo, frameThree, frameFour, frameFive];

const Header = () => {
  return (
    <Main>
      <NavbarContainer>
        <Navbar />
      </NavbarContainer>

      <HeaderWrapper>
        <AccentDot className="dot-one" />
        <AccentDot className="dot-two" />
        <AccentDot className="dot-three" />

        <Content>
          <HeroBadge>UAE Technology Company</HeroBadge>
          <Title>Intelligent Hardware, Software &amp; Automation Solutions</Title>
          <Description>
            ARM-SBC is a UAE-registered technology company building reliable,
            scalable solutions from ARM-based embedded boards to home automation
            systems, KNX devices, and smart infrastructure products. One trusted
            brand across multiple technology domains.
          </Description>

          <ButtonGroup>
            <Link to="/hardware">
              <ExploreButton>
                Explore Hardware <FiArrowUpRight />
              </ExploreButton>
            </Link>
            <Link to="/software">
              <ExploreButtonOutline>
                Software &amp; Apps <FiArrowUpRight />
              </ExploreButtonOutline>
            </Link>
          </ButtonGroup>

          <StatsRow>
            {stats.map(([value, label]) => (
              <StatItem key={label}>
                <img src={tickIcon} alt="" aria-hidden="true" />
                <span>
                  <strong>{value}</strong>
                  {label}
                </span>
              </StatItem>
            ))}
          </StatsRow>
        </Content>

        <HeroImageWrapper>
          <HeroImageStage>
            {heroFrames.map((frame, index) => (
              <HeroImage
                key={frame}
                src={frame}
                alt={index === 0 ? "ARM SBC embedded hardware board" : ""}
                aria-hidden={index === 0 ? undefined : "true"}
                $index={index}
              />
            ))}
          </HeroImageStage>
        </HeroImageWrapper>
      </HeaderWrapper>

      <AboutUs />
      <Footer />
    </Main>
  );
};

export default Header;
