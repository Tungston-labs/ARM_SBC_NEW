import React from "react";
import Navbar from "../../Components/Navbar/Navbar";
import {
  Container,
  LoadingText,
  PageHeader,
  PageSubtitle,
  PageTitle,
  Wrapper,
} from "./newProductList.styles";

import { useCatalogLogic } from "../../Hooks/useCatalogLogic";

import ProcessorList from "../../Components/Newproduct/ProcessorList";
import ProcessorDetails from "../../Components/Newproduct/Processordetails";
import ProductGrid from "../../Components/Newproduct/ProductList";
import { Main } from "../Inquiryform/InquiryPage.Styles";
import { NavbarContainer } from "../product/singleProduct.style";
import Footer from "../../Components/Footer/Footer";

const CatalogPage = () => {
  const logic = useCatalogLogic();

  const {
    vendorSections,
    loading,
    selectedCategory,
    selectedProcessor,
    selectedProcessorDetails,
    onProcessorSelect,
  } = logic;

  return (
    <Main>
      <NavbarContainer>
        <Navbar />
      </NavbarContainer>
      <Container>
        <Wrapper>
          <PageHeader>
            <PageTitle>Hardware</PageTitle>
            <PageSubtitle>
              Explore our range of high - performance ARM Single Board Computers.
            </PageSubtitle>
          </PageHeader>

          {loading && vendorSections.length === 0 && (
            <LoadingText>Loading...</LoadingText>
          )}

          {!selectedCategory && !loading && (
            <LoadingText>Loading catalog...</LoadingText>
          )}

          {selectedCategory && vendorSections.length > 0 && (
            <ProcessorList
              vendorSections={vendorSections}
              selectedProcessor={selectedProcessor}
              onSelect={onProcessorSelect}
            />
          )}

          {selectedProcessorDetails && (
            <ProcessorDetails processor={selectedProcessorDetails} />
          )}

          {selectedProcessor && (
            <ProductGrid processorId={selectedProcessor.id} />
          )}
        </Wrapper>
      </Container>
        <Footer />
    </Main>
  );
};

export default CatalogPage;
