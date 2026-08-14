import React, { useState, useEffect } from "react";
import {
  BOARD_PLACEHOLDER,
  productImageOrPlaceholder,
} from "../../utils/productImage";

const ProductBoardImage = ({
  product,
  src,
  alt,
  loading = "lazy",
  decoding = "async",
  ...props
}) => {
  const targetSrc = src ?? productImageOrPlaceholder(product);
  const [currentSrc, setCurrentSrc] = useState(targetSrc);

  useEffect(() => {
    setCurrentSrc(targetSrc);
  }, [targetSrc]);

  const handleError = () => {
    if (currentSrc !== BOARD_PLACEHOLDER) {
      setCurrentSrc(BOARD_PLACEHOLDER);
    }
  };

  return (
    <img
      src={currentSrc}
      alt={alt || product?.name || "ARM-SBC board"}
      loading={loading}
      decoding={decoding}
      onError={handleError}
      {...props}
    />
  );
};

export default ProductBoardImage;
