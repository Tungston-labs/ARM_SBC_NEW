// src/pages/product/ProductsContainer.jsx
import React, { useEffect, useState } from "react";
import Layout from "../../Layout/Layout";
import { fetchCatalog } from "../../services/productService";
import Products from "./Products";

const ProductsContainer = () => {
  const [catalog, setCatalog] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await fetchCatalog();
        setCatalog(data || []);
      } catch (err) {
        console.error("Failed to load catalog", err);
        setError("Failed to load products catalog.");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  return (
    <Layout>
      <Products catalog={catalog} loading={loading} error={error} />
    </Layout>
  );
};

export default ProductsContainer;

