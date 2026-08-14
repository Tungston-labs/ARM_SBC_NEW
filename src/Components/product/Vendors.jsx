import React, { useState, useEffect } from "react";
import {
  VendorsContainer,
  VendorGrid,
  VendorCard,
  VendorImage,
  VendorTitle
} from "./vendor.style";

import allwinnerImg from "../../assets/main/allwinner-01.svg";
import rockchipImg from "../../assets/main/rockchip.svg";

const vendorData = [
  { id: 1, name: "", image: allwinnerImg },
  { id: 2, name: "", image: rockchipImg },
];

export default function Vendors() {
  const [products, setProducts] = useState([]);
  const [selectedVendor, setSelectedVendor] = useState("");

  // ▶ Fetch backend products
  useEffect(() => {
    fetch("http://your-backend/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  // ▶ Filter logic
  const filteredProducts =
    selectedVendor === ""
      ? products
      : products.filter((p) => p.company === selectedVendor);

  return (
    <VendorsContainer>
      <VendorGrid>
        {vendorData.map((vendor) => (
          <VendorCard
            key={vendor.id}
            onClick={() => setSelectedVendor(vendor.name)} // ★ filter trigger
          >
            <VendorImage src={vendor.image} alt={vendor.name} />
            <VendorTitle>{vendor.name}</VendorTitle>
          </VendorCard>
        ))}
      </VendorGrid>

      {/* ★ Show filtered products – you can replace with your design */}
      <div style={{ marginTop: "2rem", color: "white", textAlign: "center" }}>
        {filteredProducts.map((product) => (
          <p key={product.id}>{product.productName}</p>
        ))}
      </div>
    </VendorsContainer>
  );
}
