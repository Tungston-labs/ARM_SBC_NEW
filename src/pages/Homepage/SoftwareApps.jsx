import React, { useState } from "react";
import { FiArrowUpRight, FiSearch } from "react-icons/fi";
import rekoryLogo from "../../assets/main/rekorylogo.svg";
import thijaraLogo from "../../assets/main/thijara.svg";
import linxorbitLogo from "../../assets/main/linxorbit.svg";
import veltnovaLogo from "../../assets/main/veltnovalogo.png";
import {
  SoftwareSection,
  SoftwareContainer,
  SoftwareHeading,
  SoftwareIntro,
  SoftwareGrid,
  SoftwareCard,
  CardHeader,
  IconWrap,
  ProductLogo,
  StatusBadge,
  ProductName,
  ProductDescription,
  CardLink,
  ComingSoonNote,
  SearchContainer,
  SearchWrapper,
  SearchInput,
  ClearButton,
  NoResultsMessage,
} from "./SoftwareApps.style";

const softwareProducts = [
  {
    name: "Rekory",
    description: "Modern HR software for workforce management, payroll, and people operations.",
    url: "https://rekory.com",
    logo: rekoryLogo,
    logoKey: "rekory",
  },
  {
    name: "Thijara",
    description: "Trading platform built for active traders and market participants.",
    url: "https://thijara.me",
    logo: thijaraLogo,
    logoKey: "thijara",
  },
  {
    name: "LinxOrbit",
    description: "Satellite link budget tool for planning and analyzing RF communication links.",
    url: "https://linxorbit.com",
    logo: linxorbitLogo,
    logoKey: "linxorbit",
  },
  {
    name: "Veltnova",
    description: "Smart building automation platform for connected living and unified device control.",
    url: "https://veltnova.com",
    logo: veltnovaLogo,
    logoKey: "veltnova",
  },
];

const SoftwareApps = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = softwareProducts.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <SoftwareSection>
      <SoftwareContainer>
        <SoftwareHeading>Software &amp; Apps</SoftwareHeading>
        <SoftwareIntro>
          ARM-SBC develops software for business management, automation,
          technical calculation, monitoring, and industry-specific workflows —
          all built with the same focus on usability, reliability, and practical
          deployment.
        </SoftwareIntro>

        <SearchContainer>
          <SearchWrapper>
            <FiSearch className="search-icon" />
            <SearchInput
              type="text"
              placeholder="Search software solutions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <ClearButton onClick={() => setSearchQuery("")} aria-label="Clear search query">
                &times;
              </ClearButton>
            )}
          </SearchWrapper>
        </SearchContainer>

        {filteredProducts.length === 0 ? (
          <NoResultsMessage>
            <h3>No Software Solutions Found</h3>
            <p>We couldn't find any application matching "{searchQuery}". Try adjusting your keywords.</p>
          </NoResultsMessage>
        ) : (
          <SoftwareGrid>
            {filteredProducts.map((product) => {
              const Icon = product.icon;

              return (
                <SoftwareCard key={product.name} $comingSoon={product.comingSoon}>
                  <CardHeader>
                    <IconWrap
                      aria-hidden="true"
                      $hasLogo={!!product.logo}
                      $logoKey={product.logoKey}
                    >
                      {product.logo ? (
                        <ProductLogo
                          src={product.logo}
                          alt={`${product.name} logo`}
                          $logoKey={product.logoKey}
                        />
                      ) : (
                        <Icon />
                      )}
                    </IconWrap>
                    {product.comingSoon && (
                      <StatusBadge>Under Development</StatusBadge>
                    )}
                  </CardHeader>

                  <ProductName>{product.name}</ProductName>
                  <ProductDescription>{product.description}</ProductDescription>

                  {product.url ? (
                    <CardLink
                      href={product.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Visit {product.name}
                      <span>
                        <FiArrowUpRight />
                      </span>
                    </CardLink>
                  ) : (
                    <ComingSoonNote>Coming soon — stay tuned for updates.</ComingSoonNote>
                  )}
                </SoftwareCard>
              );
            })}
          </SoftwareGrid>
        )}
      </SoftwareContainer>
    </SoftwareSection>
  );
};

export default SoftwareApps;
