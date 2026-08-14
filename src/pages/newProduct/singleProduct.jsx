import React, { useEffect } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { AiOutlineShoppingCart } from "react-icons/ai";
import {
  SingleWrapper,
  SingleCard,
  TopSection,
  ImageBox,
  DetailsBox,
  Title,
  Price,
  AvailabilityTag,
  AddToCartButton,
  BackButton,
  DetailActions,
  SectionPanel,
  SectionTitle,
  InfoGrid,
  InfoItem,
} from "./singleProduct.styled";
import { useDispatch, useSelector } from "react-redux";
import { fetchSingleProduct } from "../../redux/newProductSlice";
import { Container } from "./newProductList.styles";
import { Main } from "../Inquiryform/InquiryPage.Styles";
import { NavbarContainer } from "../product/singleProduct.style";
import Navbar from "../../Components/Navbar/Navbar";
import ProductBoardImage from "../../Components/ProductCard/ProductBoardImage";
import {
  formatCapacityGB,
  formatDram,
  formatEthernet,
  formatStorage,
} from "../../utils/specFormat";
import { addProductToCart } from "../../redux/cartSlice";
import { formatApiError } from "../../utils/apiError";

const SingleProductPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const { singleProduct, loading, error } = useSelector(
    (state) => state.hardware,
  );
  const { accessToken } = useSelector((state) => state.auth);

  useEffect(() => {
    if (id) dispatch(fetchSingleProduct(id));
  }, [id, dispatch]);

  if (error) return <Container>Error: {error}</Container>;
  if (loading && !singleProduct) return <Container>Loading...</Container>;

  const product = singleProduct;
  if (!product) return <Container>Product not found.</Container>;
  const processor = product.processor ?? {};
  const socCapability = (value) =>
    value && value !== "none" ? value : null;
  const InfoRow = ({ label, value }) => {
    if (!value) return null;
    return (
      <InfoItem>
        <label>{label}</label>
        <span>{value}</span>
      </InfoItem>
    );
  };

  const BoolRow = ({ label, value }) => {
    if (!value) return null;
    return (
      <InfoItem>
        <label>{label}</label>
        <span>Yes</span>
      </InfoItem>
    );
  };

  const SpecSection = ({ title, children }) => (
    <SectionPanel>
      <SectionTitle>{title}</SectionTitle>
      <InfoGrid>{children}</InfoGrid>
    </SectionPanel>
  );

  const backImage = product.image_variants?.back?.medium || product.back_image;
  const softwareSupport = product.software_support || {};
  const sourceUrl = softwareSupport.source_url || product.source_url || "https://github.com/arm-sbc";
  const imageBuildNotes =
    softwareSupport.image_build_notes ||
    product.image_build_notes ||
    "Compile sources and create bootable OS images";
  const schematicNote =
    softwareSupport.schematic_note ||
    product.schematic_note ||
    "Available upon request";
  const supportedOs =
    softwareSupport.supported_os?.length || product.supported_os?.length
      ? softwareSupport.supported_os || product.supported_os
      : ["Ubuntu", "Debian", "Armbian", "Buildroot", "Yocto", "Android"];

  const handleAddToCart = () => {
    if (!product?.id) {
      toast.error("Product ID missing.");
      return;
    }

    dispatch(addProductToCart({ productId: product.id }))
      .unwrap()
      .then(() => toast.success(`${product.name} added to cart.`))
      .catch((err) => toast.error(formatApiError(err?.data || err, "Could not add product to cart.")));
  };

  const handleBack = () => {
    if (location.state?.from) {
      navigate(location.state.from);
      return;
    }
    if (window.history.length > 1) {
      navigate(-1);
      return;
    }
    navigate("/hardware");
  };

  return (
    <Main>
      <NavbarContainer>
        <Navbar />
      </NavbarContainer>
      <Container>
        <SingleWrapper>
          <SingleCard>
            <BackButton type="button" onClick={handleBack}>
              Back to hardware
            </BackButton>
            {/* ---------- PRODUCT TOP SECTION ---------- */}
            <TopSection>
              <ImageBox>
                <ProductBoardImage
                  product={product}
                  alt={`${product.name} front`}
                  loading="eager"
                  decoding="async"
                />
                {backImage && (
                  <ProductBoardImage
                    product={product}
                    src={backImage}
                    alt={`${product.name} back`}
                    loading="lazy"
                    decoding="async"
                  />
                )}
              </ImageBox>

              <DetailsBox>
                <Title>{product.name}</Title>

                {product.short_tagline && (
                  <p style={{ margin: "0", color: "#a8077d", fontSize: "11px" }}>
                    {product.short_tagline}
                  </p>
                )}

                <Price>{formatDram(product.dram_config, product.ram_gb, product.memory_type)}</Price>

                <AvailabilityTag available={product.available}>
                  {product.available ? "In Stock" : "Out of Stock"}
                </AvailabilityTag>

               

                <InfoGrid>
                  <InfoRow label="Processor" value={product.processor?.code || product.processor?.name} />
                  <InfoRow label="DRAM" value={formatDram(product.dram_config, product.ram_gb, product.memory_type)} />
                  <InfoRow label="Storage" value={formatStorage(product.emmc_config, product.storage)} />
                  <InfoRow label="Ethernet" value={formatEthernet(product.ethernet_display || product.ethernet)} />
                  <InfoRow label="Form Factor" value={product.form_factor} />
                  <InfoRow label="Power Input" value={product.power_input} />
                </InfoGrid>
                 <DetailActions>
                  <AddToCartButton onClick={handleAddToCart} disabled={!product.available}>
                    <AiOutlineShoppingCart />
                    Add to cart
                  </AddToCartButton>
                </DetailActions>
              </DetailsBox>
              
            </TopSection>

            {accessToken ? (
              <>
                <SpecSection title="Memory & Storage">
                  <InfoRow label="Memory Type" value={product.memory_type} />
                  <InfoRow label="DRAM Config" value={formatCapacityGB(product.dram_config)} />
                  <InfoRow label="eMMC" value={formatCapacityGB(product.emmc_config)} />
                  <InfoRow label="Storage Slots" value={product.storage_slots} />
                </SpecSection>

                <SpecSection title="Connectivity & Expansion">
                  <InfoRow label="WiFi" value={product.wifi} />
                  <InfoRow label="Expansion" value={product.expansion} />
                  <InfoRow label="GPIO Headers" value={product.gpio_headers} />
                  <InfoRow label="Ethernet" value={formatEthernet(product.ethernet_display || product.ethernet)} />
                  <BoolRow label="RS232" value={product.rs232} />
                  <BoolRow label="RS485" value={product.rs485} />
                </SpecSection>

                <SpecSection title="Display & USB">
                  <InfoRow label="Video Connectors" value={product.video_connectors} />
                  <BoolRow label="HDMI IN" value={product.hdmi_in} />
                  <BoolRow label="HDMI OUT" value={product.hdmi_out} />
                  <BoolRow label="C Type" value={product.type_c} />
                  <InfoRow label="SoC DP" value={socCapability(processor.dp)} />
                  <InfoRow label="SoC LVDS" value={socCapability(processor.lvds)} />
                  <InfoRow label="SoC eDP" value={socCapability(processor.edp)} />
                  <InfoRow label="SoC DSI" value={socCapability(processor.dsi)} />
                  <InfoRow label="SoC USB2" value={socCapability(processor.usb2)} />
                  <InfoRow label="SoC USB3" value={socCapability(processor.usb3)} />
                </SpecSection>

                <SpecSection title="Audio & Debug">
                  <BoolRow label="Debug Port" value={product.debug_port} />
                  <BoolRow label="Speaker" value={product.speaker} />
                  <BoolRow label="Audio Amplifier" value={product.audio_amplifier} />
                </SpecSection>

                {product.port_socket_details && (
                  <SpecSection title="Port & Socket Details">
                    {Object.entries(product.port_socket_details).map(([label, value]) => (
                      <InfoRow key={label} label={label} value={String(value)} />
                    ))}
                  </SpecSection>
                )}
              </>
            ) : (
              <SpecSection title="Detailed Specs">
                <InfoItem>
                  <label>Customer access</label>
                  <span>Log in or register to view full board specs, connector descriptions, and port/socket details.</span>
                </InfoItem>
              </SpecSection>
            )}

            <SpecSection title="OS Support">
              <InfoItem>
                <label>Supported OS</label>
                <span>{supportedOs.join(", ")}</span>
              </InfoItem>
              <InfoItem>
                <label>Android</label>
                <span>Supported</span>
              </InfoItem>
              <InfoItem>
                <label>Bootloader</label>
                <span>
                  {softwareSupport.supports_upstream_uboot ?? product.supports_upstream_uboot ?? true
                    ? "Upstream U-Boot supported"
                    : "Vendor U-Boot support"}
                </span>
              </InfoItem>
              <InfoItem>
                <label>Kernel</label>
                <span>
                  {softwareSupport.supports_upstream_kernel ?? product.supports_upstream_kernel ?? true
                    ? "Upstream Linux kernel supported"
                    : "Vendor kernel support"}
                </span>
              </InfoItem>
              <InfoItem>
                <label>Build Sources</label>
                <span>
                  <a
                    href={sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {sourceUrl.replace(/^https?:\/\//, "")}
                  </a>
                </span>
              </InfoItem>
              <InfoItem>
                <label>Image Builds</label>
                <span>{imageBuildNotes}</span>
              </InfoItem>
              <InfoItem>
                <label>Schematic</label>
                <span>{schematicNote}</span>
              </InfoItem>
            </SpecSection>
          </SingleCard>
        </SingleWrapper>
      </Container>
    </Main>
  );
};

export default SingleProductPage;
