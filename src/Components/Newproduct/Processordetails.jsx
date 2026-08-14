import React from "react";
import {
  Card,
  Title,
  ProcessorDetailsWrapper,
  ProcessorImage,
  ProcessorInfo,
  ProcessorTitle,
  ProcessorTagline,
  SpecList,
  SpecItem,
} from "../../pages/newProduct/newProductList.styles";
import {
  formatCapacityGB,
  formatClock,
  formatEthernet,
} from "../../utils/specFormat";

const ProcessorDetails = ({ processor }) => {
  if (!processor) return null;

  const shouldShow = (value) =>
    value !== null &&
    value !== undefined &&
    value !== "" &&
    value !== "no"&&
    value!=="none";

  // Show boolean specs only if true / "yes"
  const showBoolean = (value) => value === true || value === "yes";
  const detailTitle = processor.vendor_name
    ? `Processor Details ${processor.vendor_name} (${processor.name})`
    : `Processor Details${processor.name ? ` (${processor.name})` : ""}`;

  return (
    <Card $variant="section">
      <Title>{detailTitle}</Title>

      <ProcessorDetailsWrapper>
        {shouldShow(processor.image) && (
          <ProcessorImage src={processor.image} alt={processor.name} />
        )}

        <ProcessorInfo>
          {shouldShow(processor.name) && (
            <ProcessorTitle>{processor.name}</ProcessorTitle>
          )}

          {shouldShow(processor.soc) && (
            <ProcessorTagline>{processor.soc}</ProcessorTagline>
          )}

          <SpecList>
            {/* Architecture / CPU */}
            {shouldShow(processor.architecture) && (
              <SpecItem>
                <span>Architecture:</span> {processor.architecture}
              </SpecItem>
            )}

            {shouldShow(processor.cpu) && (
              <SpecItem>
                <span>CPU:</span> {processor.cpu}
              </SpecItem>
            )}

            {shouldShow(processor.max_clock) && (
              <SpecItem>
                <span>Max Clock:</span> {formatClock(processor.max_clock)}
              </SpecItem>
            )}

            {/* GPU / NPU */}
            {shouldShow(processor.gpu) && (
              <SpecItem>
                <span>GPU:</span> {processor.gpu}
              </SpecItem>
            )}

            {shouldShow(processor.npu) && (
              <SpecItem>
                <span>NPU:</span> {processor.npu}
              </SpecItem>
            )}

            {/* Cache */}
            {shouldShow(processor.l1_cache) && (
              <SpecItem>
                <span>L1 Cache:</span> {processor.l1_cache}
              </SpecItem>
            )}

            {shouldShow(processor.l2_l3_cache) && (
              <SpecItem>
                <span>L2/L3 Cache:</span> {processor.l2_l3_cache}
              </SpecItem>
            )}

            {/* Max DRAM */}
            {shouldShow(processor.max_ram) && (
              <SpecItem>
                <span>Max DRAM:</span> {formatCapacityGB(processor.max_ram)}
              </SpecItem>
            )}

            {/* Display Interfaces */}
            {shouldShow(processor.hdmi) && (
              <SpecItem>
                <span>HDMI:</span> {processor.hdmi}
              </SpecItem>
            )}

            {shouldShow(processor.lvds) && (
              <SpecItem>
                <span>LVDS:</span> {processor.lvds}
              </SpecItem>
            )}

            {shouldShow(processor.edp) && (
              <SpecItem>
                <span>eDP:</span> {processor.edp}
              </SpecItem>
            )}

            {shouldShow(processor.dp) && (
              <SpecItem>
                <span>DP:</span> {processor.dp}
              </SpecItem>
            )}

            {shouldShow(processor.dsi) && (
              <SpecItem>
                <span>DSI:</span> {processor.dsi}
              </SpecItem>
            )}

            {/* USB Interfaces */}
            {shouldShow(processor.usb2) && (
              <SpecItem>
                <span>USB 2.0:</span> {processor.usb2}
              </SpecItem>
            )}

            {shouldShow(processor.usb3) && (
              <SpecItem>
                <span>USB 3.0:</span> {processor.usb3}
              </SpecItem>
            )}

            {/* Boolean Interfaces */}
            {showBoolean(processor.sdio) && (
              <SpecItem>
                <span>SDIO:</span> Yes
              </SpecItem>
            )}

            {showBoolean(processor.sata) && (
              <SpecItem>
                <span>SATA:</span> Yes
              </SpecItem>
            )}

            {/* Ethernet */}
            {shouldShow(processor.ethernet_mac) && (
              <SpecItem>
                <span>Ethernet:</span> {formatEthernet(processor.ethernet_mac)}
              </SpecItem>
            )}
          </SpecList>
        </ProcessorInfo>
      </ProcessorDetailsWrapper>
    </Card>
  );
};

export default ProcessorDetails;
