import { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchCategories,
  fetchCategoryProcessors,
  fetchAllProducts,
  clearVendors,
  clearProcessors,
  clearBoards,
  clearProducts,
} from "../redux/newProductSlice";

export const useCatalogLogic = () => {
  const dispatch = useDispatch();

  const {
    categories,
    vendors,
    vendorSections,
    processors,
    products,
    boards,
    loading,
    pagination,
  } = useSelector((state) => state.hardware);

  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedProcessor, setSelectedProcessor] = useState(null);
  const [selectedProcessorDetails, setSelectedProcessorDetails] =
    useState(null);

  const [showSoftwareSection, setShowSoftwareSection] = useState(false);

  const [filters, setFilters] = useState({
    ram_gb: "",
    price_min: "",
    price_max: "",
    available: "",
  });

  const hardwareCategorySelected = useRef(false);

  // Load categories
  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  const onCategorySelect = (category) => {
    setSelectedCategory(category);

    setSelectedProcessor(null);
    setSelectedProcessorDetails(null);

    dispatch(clearVendors());
    dispatch(clearProcessors());
    dispatch(clearBoards());
    dispatch(clearProducts());

    setFilters({
      ram_gb: "",
      price_min: "",
      price_max: "",
      available: "",
    });

    dispatch(fetchCategoryProcessors(category.id));

    setShowSoftwareSection(category.name.toLowerCase() === "software");
  };

  // Auto-select hardware category so catalog lands on processors directly
  useEffect(() => {
    if (Array.isArray(categories) && categories.length > 0 && !selectedCategory && !hardwareCategorySelected.current) {
      const hardwareCategory = categories.find(
        (c) => c.name.toLowerCase() !== "software"
      );
      if (hardwareCategory) {
        hardwareCategorySelected.current = true;
        onCategorySelect(hardwareCategory);
      }
    }
  }, [categories, selectedCategory]);

  const onProcessorSelect = (processor) => {
    setSelectedProcessor(processor);
    setSelectedProcessorDetails(processor);

    dispatch(clearProducts());

    dispatch(
      fetchAllProducts({
        processor_id: processor.id,
        page: 1,
      })
    );
  };

  const visibleProducts =
    selectedProcessor?.id && Array.isArray(products)
      ? products.filter((product) => product.processor?.id === selectedProcessor.id)
      : [];

  const orderedVendorSections = [...vendorSections].sort((a, b) => {
    const order = ["rockchip", "allwinner"];
    return (
      order.indexOf(a.vendor.name.toLowerCase()) -
      order.indexOf(b.vendor.name.toLowerCase())
    );
  });

  return {
    categories,
    vendors,
    vendorSections: orderedVendorSections,
    processors,
    products: visibleProducts,
    boards,
    loading,
    pagination,

    selectedCategory,
    selectedProcessor,
    selectedProcessorDetails,

    showSoftwareSection,

    filters,
    setFilters,

    onCategorySelect,
    onProcessorSelect,
  };
};
