// src/pages/product/VendorProducts.jsx
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getProductCatalog } from "../../services/productService";
import {
  ProductsPageWrapper,
  ProductsTitle,
  VendorBackLink,
  VendorSectionTitle,
  ProcessorCardWrapper,
  ProcessorHeader,
  ProcessorMetaBadges,
  BoardList,
  BoardItem,
} from "./product.style";

export default function VendorProducts() {
  const { vendor } = useParams(); // "rockchip" or "allwinner"
  const [processors, setProcessors] = useState([]);
  const [vendorLabel, setVendorLabel] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const data = await getProductCatalog();
        const match = data.find(
          (group) => group.vendor.toLowerCase() === vendor.toLowerCase()
        );
        if (match) {
          setVendorLabel(match.vendor);
          setProcessors(match.processors || []);
        } else {
          setVendorLabel("Unknown vendor");
          setProcessors([]);
        }
      } catch (e) {
        console.error("Failed to load vendor catalog:", e);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [vendor]);

  return (
    <ProductsPageWrapper>
      <VendorBackLink>
        <Link to="/hardware">← Back to vendors</Link>
      </VendorBackLink>

      <ProductsTitle>{vendorLabel}</ProductsTitle>

      {loading && <p>Loading...</p>}

      {!loading &&
        processors.map((p) => (
          <section key={p.id}>
            <VendorSectionTitle>
              {p.name}{" "}
              {p.cpu_cores
                ? `– ${p.cpu_cores} cores (${p.cpu_arch || ""})`
                : ""}
            </VendorSectionTitle>

            <ProcessorCardWrapper>
              <ProcessorMetaBadges>
                {p.npu_tops !== null && (
                  <span>NPU {p.npu_tops} TOPS</span>
                )}
                {p.max_dram_gb && (
                  <span>Up to {p.max_dram_gb} GB RAM</span>
                )}
                {/* display interfaces badges: HDMI / LVDS / eDP / DP */}
                <span>
                  Display:
                  {[
                    p.hdmi && p.hdmi !== "none" && "HDMI",
                    p.lvds && p.lvds !== "none" && "LVDS",
                    p.edp && p.edp !== "none" && "eDP",
                    p.dp && p.dp !== "none" && "DP",
                  ]
                    .filter(Boolean)
                    .join(", ") || " —"}
                </span>
              </ProcessorMetaBadges>

              <BoardList>
                {(p.boards || []).map((b) => (
                  <BoardItem key={b.id}>
                    <h4>{b.name}</h4>
                    {b.short_tagline && <p>{b.short_tagline}</p>}
                    <p>DRAM: {b.dram_config || "—"}</p>
                    <p>eMMC: {b.emmc_config || "—"}</p>
                    <p>Video: {b.video_connectors || "—"}</p>
                    <p>Ethernet: {b.ethernet || "—"}</p>
                    <p>Wi-Fi: {b.wifi || "—"}</p>
                    <p>Expansion: {b.expansion || "—"}</p>
                  </BoardItem>
                ))}
              </BoardList>
            </ProcessorCardWrapper>
          </section>
        ))}
    </ProductsPageWrapper>
  );
}

