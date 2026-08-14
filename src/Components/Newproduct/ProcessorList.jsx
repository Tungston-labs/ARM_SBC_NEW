import React from "react";
import {
  Card,
  List,
  ListItem,
  VendorSectionHeader,
  VendorBody,
  VendorDescription,
  VendorIntro,
  VendorLogoWrap,
  VendorLogo,
  VendorName,
} from "../../pages/newProduct/newProductList.styles";
import { getVendorLogo } from "../../utils/vendorLogos";

const vendorCopy = {
  rockchip: "High - performance processors for embedded applications.",
  allwinner: "Cost - effective & reliable solutions for diverse applications.",
};

const ProcessorList = ({ vendorSections, selectedProcessor, onSelect }) => (
  <>
    {vendorSections.map(({ vendor, processors }) => {
      const logo = getVendorLogo(vendor);
      const vendorKey = vendor.name?.toLowerCase().trim();
      const description =
        vendor.description ||
        vendor.short_description ||
        vendorCopy[vendorKey] ||
        "ARM single board computer processor family.";

      return (
      <Card key={vendor.id} $variant="vendor">
        <VendorSectionHeader>
          {logo && (
            <VendorLogoWrap>
              <VendorLogo src={logo} alt={`${vendor.name} logo`} />
            </VendorLogoWrap>
          )}
          <VendorBody>
            <VendorIntro>
              <VendorName>{vendor.name}</VendorName>
              <VendorDescription>{description}</VendorDescription>
            </VendorIntro>
            <List>
              {processors.map((p) => (
                <ListItem
                  key={p.id}
                  active={selectedProcessor?.id === p.id}
                  onClick={() => onSelect(p)}
                >
                  {p.name}
                </ListItem>
              ))}
            </List>
          </VendorBody>
        </VendorSectionHeader>
      </Card>
      );
    })}
  </>
);

export default ProcessorList;
