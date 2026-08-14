import React from "react";
import {
  Card,
  Title,
  List,
  ListItem,
  VendorLogoWrap,
  VendorLogo,
} from "../../pages/newProduct/newProductList.styles";
import { getVendorLogo } from "../../utils/vendorLogos";

const VendorList = ({ vendors, selectedVendor, onSelect }) => (
  <Card $variant="vendor">
    <Title>Vendors</Title>
    <List>
      {vendors.map((v) => {
        const logo = getVendorLogo(v);

        return (
          <ListItem
            key={v.id}
            active={selectedVendor?.id === v.id}
            onClick={() => onSelect(v)}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              {logo && (
                <VendorLogoWrap style={{ width: 52, height: 52, padding: 8 }}>
                  <VendorLogo src={logo} alt={`${v.name} logo`} />
                </VendorLogoWrap>
              )}
              <span>{v.name}</span>
            </div>
          </ListItem>
        );
      })}
    </List>
  </Card>
);

export default VendorList;
