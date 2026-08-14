import React from "react";
import {
  ProductsWrapper,
  Card,
  ProductImage,
  ProductTitle,
} from "./ProductSection.style";
import { useNavigate } from "react-router-dom";
import {
  formatDram,
  formatStorage,
} from "../../utils/specFormat";
import ProductBoardImage from "./ProductBoardImage";

const ProductSection = ({ products }) => {
  const navigate = useNavigate();

  if (!products || products.length === 0) {
    return <p>No hardware available</p>;
  }

  return (
    <ProductsWrapper>
      {products.map((product) => (
          <Card
            key={product.id}
            onClick={() => navigate(`/singleproducts/${product.id}`)}
            style={{ cursor: "pointer" }}
          >
            <ProductImage as={ProductBoardImage} product={product} alt={product.name} />
            <ProductTitle>
              {product.name}, {formatDram(product.dram_config, product.ram_gb, product.memory_type)}, {formatStorage(product.emmc_config, product.storage)}
            </ProductTitle>
          </Card>
      ))}
    </ProductsWrapper>
  );
};

export default ProductSection;
