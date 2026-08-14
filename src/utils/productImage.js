import boardPlaceholder from "../assets/board-placeholder.svg";

export const BOARD_PLACEHOLDER = boardPlaceholder;

/** Resolve the best available product/board image URL from API fields. */
export function resolveProductImage(product) {
  if (!product) return null;

  return (
    product.image_variants?.front?.thumb ||
    product.image_variants?.front?.medium ||
    product.images?.front ||
    product.front_image_thumb ||
    product.front_image ||
    product.image_variants?.back?.thumb ||
    product.image_variants?.back?.medium ||
    product.images?.back ||
    product.back_image_thumb ||
    product.back_image ||
    product.image ||
    null
  );
}

export function productImageOrPlaceholder(product) {
  return resolveProductImage(product) || BOARD_PLACEHOLDER;
}
