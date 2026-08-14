import { useState, useEffect } from "react";
import {
  ProductList,
  ProductCard,
  ProductTitle,
  ProductAction,
  ProductSpecs,
  Heading,
  MobileOnly,
  DesktopOnly,
  EmptyCartWrapper,
  QuantityInput,

  CardHeader,
  ProductSubtitle,
  QuantityWrapper,
  SpecsGrid,
  SpecItem,
} from "../../pages/Inquiryform/InquiryPage.Styles";
import React from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import { Divider } from "../../pages/cartpage/CartPage.Styles";
import Nodata from "../../assets/inquriy/mobilenodata.svg";
import Nodatas from "../../assets/inquriy/nodata.svg";
import { products as productsData } from "../../pages/Inquiryform/productsData";
import { useDispatch, useSelector } from "react-redux";
import { fetchCartItems } from "../../redux/cartSlice";
import { Link } from "react-router-dom";
import { FiTrash2 } from "react-icons/fi";

function ProductListSection({ selectedProducts, setSelectedProducts }) {
  const dispatch = useDispatch();
  const [isOpen, setIsOpen] = useState(false);
  const cartToken = localStorage.getItem("cartToken");

  const { cart, loading } = useSelector((state) => state.cart);
  const items = cart?.items || [];

  useEffect(() => {
    if (cartToken) {
      dispatch(fetchCartItems({ cartToken }));
    }
  }, [dispatch, cartToken]);

  useEffect(() => {
    if (items?.length) {
      setSelectedProducts(items);
    } else {
      setSelectedProducts(productsData);
    }
  }, [items]);


  const handleDelete = (id) => {
    const updated = selectedProducts.filter((p) => p?.product?.id !== id);
    setSelectedProducts(updated);
  };

  return (
    <div>
      <MobileOnly>
        <Heading>Product Enquiry</Heading>
        <Divider />
        <div
          onClick={() => setIsOpen(!isOpen)}
          style={{
            cursor: "pointer",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            background: "rgba(255,255,255,0.1)",
            padding: "0.8rem 1rem",
            borderRadius: "8px",
            margin: "1rem 0",
          }}
        >
          <span>Items cart</span>
          {isOpen ? <FaChevronUp /> : <FaChevronDown />}
        </div>

        {isOpen && (
          <>
            {selectedProducts?.length > 0 ? (
              <ProductList>
                {selectedProducts?.map((product) => (
                  <ProductCard key={product.id}>
                    <ProductTitle>{product?.product?.name}</ProductTitle>
                    <ProductSpecs>
                      <li>{product?.product?.processor?.cpu} Core</li>
                      <li>{product?.product?.ram_gb} Ram</li>
                      <li>{product?.product?.storage} Storage</li>
                      <li>
                        Qty:{" "}
                        <QuantityInput
                          type="number"
                          min={1}
                          value={product.quantity || 1}
                          onChange={(e) => {
                            const updated = selectedProducts.map((p) =>
                              p.product.id === product.product.id
                                ? { ...p, quantity: parseInt(e.target.value) }
                                : p
                            );
                            setSelectedProducts(updated);
                          }}
                        />

                      </li>
                    </ProductSpecs>
                    <ProductAction>
                      <button
                        onClick={() => handleDelete(product?.product?.id)}
                      >
                        Delete
                      </button>
                      <Link to="/hardware">See more like this</Link>
                    </ProductAction>
                    <Divider />
                  </ProductCard>
                ))}
              </ProductList>
            ) : (
              <EmptyCartWrapper>
                <img src={Nodata} alt="Empty Cart" />
              </EmptyCartWrapper>
            )}
          </>
        )}
      </MobileOnly>

      <DesktopOnly>
        <Divider />
        {selectedProducts?.length > 0 ? (
          <ProductList>
            {selectedProducts?.map((product) => (
         <ProductCard key={product.product.id}>
  <CardHeader>
    <div>
      <ProductTitle>{product.product.name}</ProductTitle>

      <ProductSubtitle>
        Selected Configuration
      </ProductSubtitle>
    </div>

    <QuantityWrapper>

      <QuantityInput
        type="number"
        min={1}
        value={product.quantity || 1}
        onChange={(e) => {
          const updated = selectedProducts.map((p) =>
            p.product.id === product.product.id
              ? {
                  ...p,
                  quantity: Number(e.target.value) || 1,
                }
              : p
          );

          setSelectedProducts(updated);
        }}
      />
    </QuantityWrapper>
  </CardHeader>

  <SpecsGrid>
    <SpecItem>
      <span>⚙️ Processor</span>
      <strong>{product.product.processor.cpu} Core</strong>
    </SpecItem>

    <SpecItem>
      <span>💾 RAM</span>
      <strong>{product.product.ram_gb} GB</strong>
    </SpecItem>

    <SpecItem>
      <span>🗄️ Storage</span>
      <strong>{product.product.storage}</strong>
    </SpecItem>
  </SpecsGrid>

  <ProductAction>
    <button onClick={() => handleDelete(product.product.id)}>
      <FiTrash2/> Delete
    </button>

    <Link to="/hardware">
      Similar Products →
    </Link>
  </ProductAction>
</ProductCard>
            ))}
          </ProductList>
        ) : (
          <EmptyCartWrapper>
            <img src={Nodatas} alt="Empty Cart" />
          </EmptyCartWrapper>
        )}
      </DesktopOnly>
    </div>
  );
}

export default ProductListSection;
