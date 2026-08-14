import React, { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

import {
  Card,
  Title,
  BoardGrid,
  ProductBox,
  ProductImage,
  ProductHeader,
  ProductName,
  BoardTagline,
  BoardSpecGrid,
  BoardSpec,
  Availability,
  CartView,
  AuthNotice,
  ViewMoreBtn,
} from "../../pages/newProduct/newProductList.styles";

import { fetchAllProducts } from "../../redux/newProductSlice";
import {
  formatDram,
  formatEthernet,
  formatStorage,
} from "../../utils/specFormat";
import ProductBoardImage from "../ProductCard/ProductBoardImage";

const ProductsContainer = ({ processorId }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { accessToken } = useSelector((state) => state.auth);
  
  // Added loading from Redux state to prevent duplicate calls
  const { products: productData, current_page, total_pages, loading: isLoading } = useSelector(
    (state) => state.hardware
  );

  const [filteredProducts, setFilteredProducts] = useState([]);
  const [hasMore, setHasMore] = useState(true);
  const loader = useRef(null);

  // --- INITIAL FETCH ---
  useEffect(() => {
    if (processorId) {
      setFilteredProducts([]); 
      setHasMore(true);
      dispatch(fetchAllProducts({ processor_id: processorId, page: 1 }));
    }
  }, [processorId, dispatch]);

  // --- SYNC LOCAL STATE WITH REDUX DATA ---
  useEffect(() => {
    if (productData && productData.length > 0) {
      setFilteredProducts((prev) => {
        const unique = new Map();
        // Maintain existing items and add new ones, filtering by ID
        [...prev, ...productData].forEach((item) => unique.set(item.id, item));
        return [...unique.values()];
      });
      
      if (current_page >= total_pages) {
        setHasMore(false);
      }
    } else if (productData.length === 0 && current_page === 1) {
        // Handle case where no products exist at all
        setFilteredProducts([]);
        setHasMore(false);
    }
  }, [productData, current_page, total_pages]);

  // --- INFINITE SCROLL OBSERVER ---
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const target = entries[0];
        // Only trigger if: visible AND not already loading AND more pages exist
        if (target.isIntersecting && !isLoading && hasMore && current_page < total_pages) {
          const nextPage = current_page + 1;
          dispatch(fetchAllProducts({ processor_id: processorId, page: nextPage }));
        }
      },
      {
        root: null,
        rootMargin: "20px",
        threshold: 0.1, // Trigger as soon as the loader starts entering the view
      }
    );

    if (loader.current) {
      observer.observe(loader.current);
    }

    return () => observer.disconnect();
  }, [isLoading, hasMore, current_page, total_pages, processorId, dispatch]);

  const displayEthernet = (product) =>
    formatEthernet(product.ethernet_display || product.ethernet);

  const displayConnectors = (product) => {
    if (product.video_connectors) return product.video_connectors;
    const processor = product.processor ?? {};
    const socLabel = (value, label) =>
      value && value !== "none" ? label : null;
    const parts = [
      product.hdmi_out && "HDMI",
      socLabel(processor.dp, "DP"),
      socLabel(processor.edp, "eDP"),
      socLabel(processor.dsi, "DSI"),
      socLabel(processor.lvds, "LVDS"),
    ].filter(Boolean);
    return parts.length ? parts.join(", ") : "N/A";
  };

  const requireCustomerLogin = (targetPath, actionLabel) => {
    toast.info(`Please log in or register to ${actionLabel}.`);
    navigate("/customer-login", { state: { from: { pathname: targetPath } } });
  };

  return (
    <>
      <Card $variant="section">
        <Title>Boards</Title>
        <BoardGrid>
          {filteredProducts.length > 0 ? (
            filteredProducts.map((p) => (
              <ProductBox key={p.id}>
                <ProductImage>
                  <ProductBoardImage product={p} alt={p.name} />
                </ProductImage>

                <ProductHeader>
                  <ProductName>{p.name}</ProductName>
                  <Availability available={p.available}>
                    {p.available ? "Available" : "Out of Stock"}
                  </Availability>
                </ProductHeader>

                <BoardTagline>{p.short_tagline || "Single board computer module"}</BoardTagline>

                <BoardSpecGrid>
                  <BoardSpec>
                    <label>DRAM</label>
                    <span>{formatDram(p.dram_config, p.ram_gb, p.memory_type)}</span>
                  </BoardSpec>
                  <BoardSpec>
                    <label>Storage</label>
                    <span>{formatStorage(p.emmc_config, p.storage)}</span>
                  </BoardSpec>
                  <BoardSpec>
                    <label>Ethernet</label>
                    <span>{displayEthernet(p)}</span>
                  </BoardSpec>
                  <BoardSpec>
                    <label>Display</label>
                    <span>{displayConnectors(p)}</span>
                  </BoardSpec>
                </BoardSpecGrid>

                <CartView>
                  {!accessToken && (
                    <ViewMoreBtn>
                      Register or log in to view full specs and add boards to cart.
                    </ViewMoreBtn>
                  )}

                  <ViewMoreBtn
                    onClick={() => {
                      const targetPath = `/singleproducts/${p.id}`;
                      if (!accessToken) {
                        requireCustomerLogin(targetPath, "view board specs");
                        return;
                      }
                      navigate(targetPath, { state: { from: `${location.pathname}${location.search}` } });
                    }}
                  >
                    {accessToken ? "View specifications" : "Login to view specs"}
                  </ViewMoreBtn>
                </CartView>
              </ProductBox>
            ))
          ) : (
            !isLoading && <p style={{ padding: "20px", color: "red" }}>No hardware found.</p>
          )}
        </BoardGrid>

        {/* FIX: The loader div is always here so the observer doesn't lose its target.
            The text inside only appears when actually fetching more.
        */}
        <div ref={loader} style={{ minHeight: "50px", display: "flex", justifyContent: "center", alignItems: "center" }}>
          {isLoading && hasMore && <p>Loading more hardware...</p>}
        </div>
      </Card>
    </>
  );
};

export default ProductsContainer;
