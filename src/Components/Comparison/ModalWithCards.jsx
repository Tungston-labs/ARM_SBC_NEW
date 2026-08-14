import React, { useState, useEffect, useRef } from "react";
import {
  CloseButton,
  CompareButton,
  InnerGrid,
  ModalCard,
  Overlay,
  ProductCard,
  SubHeader,
  Title,
} from "./ModalWithCards.styled";
import ProductBoardImage from "../ProductCard/ProductBoardImage";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllCompareProducts } from "../../redux/compareSlice";
import { toast } from "react-toastify";

export default function ModalWithCards({ onClose, triggerProductId }) {
  const dispatch = useDispatch();
  const toastRef = useRef(false);
  const compareToastRef = useRef(false);

  const {  products, loading } =
    useSelector((state) => state.compare);
  const [selectedIds, setSelectedIds] = useState([]);

useEffect(() => {
  dispatch(fetchAllCompareProducts({ page: 1, page_size: 5000 }));

  if (triggerProductId) setSelectedIds([triggerProductId]);
}, [dispatch, triggerProductId]);





  const handleSelect = (id) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((pid) => pid !== id);
      } else if (prev.length < 4) {
        return [...prev, id];
      } else {
        if (!toastRef.current) {
          toastRef.current = true;
          toast.error("You can select up to 4 products only!", {
            position: "top-center",
            autoClose: 2000,
            hideProgressBar: true,
          });
          setTimeout(() => {
            toastRef.current = false;
          }, 2000);
        }
        return prev;
      }
    });
  };

  const handleCompare = () => {
    if (selectedIds.length < 2) {
      if (!compareToastRef.current) {
        compareToastRef.current = true;
        toast.error("Please select at least 2 products to compare.", {
          position: "top-center",
          autoClose: 2000,
          hideProgressBar: true,
        });
        setTimeout(() => (compareToastRef.current = false), 2000);
      }
      return;
    }

    const selectedProducts = products.filter((p) =>
      selectedIds.includes(p.id)
    );

    localStorage.setItem("comparisonProducts", JSON.stringify(selectedProducts));
    onClose();
  };

  return (
    <Overlay onClick={(e) => e.target === e.currentTarget && onClose()}>
      <ModalCard onClick={(e) => e.stopPropagation()}>
        <CloseButton onClick={onClose}>&times;</CloseButton>
        <Title>Product Comparison</Title>
        <SubHeader>Select up to 4 products</SubHeader>

        {loading ? (
          <p>Loading...</p>
        ) : (
          <InnerGrid>
            {products
              ?.slice()
              .sort((a, b) => {
                if (a.id === triggerProductId) return -1;
                if (b.id === triggerProductId) return 1;
                return 0;
              })
              .map((item) => (
                <ProductCard
                  key={item.id}
                  $selected={selectedIds.includes(item.id)}
                  $trigger={item.id === triggerProductId}
                  onClick={() => {
                    if (item.id !== triggerProductId) handleSelect(item.id);
                  }}
                >
                  <ProductBoardImage product={item} alt={item.name} />
                  <p>{item.name}</p>
                  <p>
                    RAM: {item.ram_gb} GB &nbsp; | &nbsp;
                    CPU: {item.processor?.cpu ?? "N/A"} &nbsp; | &nbsp;
                    Storage: {item.storage}
                  </p>

                  {item.id === triggerProductId && (
                    <span style={{ fontSize: "12px", color: "#28a745" }}>
                      Base Product
                    </span>
                  )}
                </ProductCard>
              ))}
          </InnerGrid>
        )}

        <CompareButton onClick={handleCompare}>Compare</CompareButton>
      </ModalCard>
    </Overlay>
  );
}
