import React, { useState, useEffect } from "react";
import { data, useNavigate } from "react-router-dom";
import {
  Container,
  Header,
  FeatureName,
  ProductInfoCell,
  FeatureCell,
  RowBox,
  Button,
  RowCell,
  RemoveButton,
  RowSpacer,
  Main,
  EmptyState,
} from "./Comparison.styled";
import Navbar from "../../Components/Navbar/Navbar";
import ModalWithCards from "../../Components/Comparison/ModalWithCards";
import Empty from "../../assets/Comparison/picture.svg";
import Footer from "../../Components/Footer/Footer";
import ProductBoardImage from "../../Components/ProductCard/ProductBoardImage";


// feature order stays the same
export const featureOrder = [
  "price",
  "architecture",
  "cpu",
  "ram_gb",
  "max_ram",
  "storage",
  "gpu",
  "npu",
  "ethernet_mac",
  "expansion",
  "l1_cache",
  "l2_l3_cache",
  "hdmi_out",
  "dp",
  "edp",
  "dsi",
  "lvds",
  "sdio",
  "sata",
  "usb2",
  "usb3",

];



const Comparison = () => {
  const [items, setItems] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const stored = localStorage.getItem("comparisonProducts");
    if (stored) setItems(JSON.parse(stored));
  }, []);

  const handleAddProduct = () => setShowModal(true);

  const handleCloseModal = () => {
    setShowModal(false);
    const stored = localStorage.getItem("comparisonProducts");
    if (stored) setItems(JSON.parse(stored));
    window.dispatchEvent(new Event("comparisonUpdated"));
  };

  const handleRemove = (id) => {
    const updated = items.filter((item) => item.id !== id);
    setItems(updated);
    localStorage.setItem("comparisonProducts", JSON.stringify(updated));
  };
const getFeatureValue = (item, feature) => {
  const processor = item.processor ?? {};

  // Helper to map choice fields
  const choiceToYesNo = (value) => (value && value !== "none" ? "Yes" : "No");

  const map = {
    price: item.price ?? "N/A",
    architecture: processor.architecture ?? "N/A",
    cpu: processor.cpu ?? "N/A",
    ram_gb: item.ram_gb ?? "N/A",
    max_ram: processor.max_ram ?? "N/A",
    storage: item.storage ?? "N/A",
    gpu: processor.gpu ?? "N/A",
    npu: processor.npu ?? "N/A",
    ethernet_mac: processor.ethernet_mac !== "none" ? processor.ethernet_mac : "No",
    expansion: item.expansion ?? "N/A",

    l1_cache: processor.l1_cache ?? "N/A",
    l2_l3_cache: processor.l2_l3_cache ?? "N/A",

    hdmi_out: choiceToYesNo(processor.hdmi),
    dp: choiceToYesNo(processor.dp),
    edp: choiceToYesNo(processor.edp),
    dsi: processor.dsi && processor.dsi !== "none" ? processor.dsi : "No",
    lvds: choiceToYesNo(processor.lvds),
    sdio: processor.sdio ? "Yes" : "No",
    sata: processor.sata ? "Yes" : "No",
    usb2: processor.usb2 && processor.usb2 !== "none" ? processor.usb2 : "No",
    usb3: processor.usb3 && processor.usb3 !== "none" ? processor.usb3 : "No",

  };

  return map[feature] ?? "N/A";
};


  return (
    <Main>
      <Navbar />
      <Container>
        <Header>
          <h1>Comparison </h1>
          <Button onClick={handleAddProduct}>Compare Product</Button>
        </Header>

        {items.length < 2 ? (
          <EmptyState>
            <img src={Empty} alt="No products" />
            <p>
              Please select at least <strong>two products</strong> to compare
            </p>
          </EmptyState>
        ) : (
          <RowCell>
            <RowBox count={items.length} isHeader>
              <FeatureName isHeader>Product Info</FeatureName>
              {items.map((item) => (
                <ProductInfoCell key={item.id}>
                  <RemoveButton onClick={() => handleRemove(item.id)}>
                    ×
                  </RemoveButton>
                  <ProductBoardImage product={item} alt={item.name} />
                  <p>{item.name}</p>
                  <p style={{ fontWeight: 400, opacity: 0.9 }}>
                    {item.ram_gb || "-"} GB&nbsp;|&nbsp; {item.processor.cpu || "-"}{" "}
                    &nbsp;|&nbsp; {item.storage || "-"}
                  </p>
                  <button onClick={() => navigate(`/singleproducts/${item.id}`)}>
                    Read more
                  </button>

                </ProductInfoCell>
              ))}
            </RowBox>

            <RowSpacer />

            {featureOrder.map((feature) => (
              <RowBox key={feature} count={items.length}>
                <FeatureName>
                  {feature.charAt(0).toUpperCase() + feature.slice(1)}
                </FeatureName>
                {items.map((item) => (
                  <FeatureCell key={`${feature}-${item.id}`}>
                    {feature === "description"
                      ? (getFeatureValue(item, feature) || "").replace(
                        /\\n/g,
                        ". "
                      )
                      : getFeatureValue(item, feature)}
                  </FeatureCell>
                ))}
              </RowBox>
            ))}
          </RowCell>
        )}

        {showModal && <ModalWithCards onClose={handleCloseModal} />}
      </Container>
      <Footer />
    </Main>
  );
};

export default Comparison;

