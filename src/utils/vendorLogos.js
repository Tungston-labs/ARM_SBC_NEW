import rockchipLogo from "../assets/main/rockchip.svg";
import allwinnerLogo from "../assets/main/allwinner-01.svg";

const LOCAL_VENDOR_LOGOS = {
  rockchip: rockchipLogo,
  allwinner: allwinnerLogo,
};

/** Resolve vendor logo from API field or local asset fallback. */
export function getVendorLogo(vendor) {
  if (!vendor) return null;

  const key = vendor.name?.toLowerCase().trim();
  return vendor.image || vendor.logo || LOCAL_VENDOR_LOGOS[key] || null;
}
