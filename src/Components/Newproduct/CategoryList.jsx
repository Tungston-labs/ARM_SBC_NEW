import React from "react";
import {
  CategoryCard,
  CategoryCards,
  CategoryContent,
  CategoryImage,
  CategoryImageGroup,
  CategoryKicker,
  CategoryTitle,
  Card,
  Title,
} from "../../pages/newProduct/newProductList.styles";
import hardwareImage from "../../assets/Comparison/chip.svg";
import rekoryImage from "../../assets/main/rekorylogo.svg";
import thijaraImage from "../../assets/main/thijaralogo.svg";

const categoryMeta = (name = "") => {
  const key = name.toLowerCase();
  if (key.includes("software")) {
    return {
      images: [rekoryImage, thijaraImage],
      kicker: "Rekory and Thijara",
      title: "Software",
    };
  }

  return {
    images: [hardwareImage],
    kicker: "ARM SBC boards",
    title: "Hardware",
  };
};

const CategoryList = ({ categories, selectedCategory, onSelect }) => (
  <Card>
    <Title>Categories</Title>
    <CategoryCards>
      {categories.map((c) => (
        (() => {
          const meta = categoryMeta(c.name);
          return (
            <CategoryCard
              key={c.id}
              $active={selectedCategory?.id === c.id}
              onClick={() => onSelect(c)}
              type="button"
            >
              <CategoryContent>
                <CategoryKicker>{meta.kicker}</CategoryKicker>
                <CategoryTitle>{meta.title || c.name}</CategoryTitle>
              </CategoryContent>
              {meta.images.length > 1 ? (
                <CategoryImageGroup>
                  {meta.images.map((image) => (
                    <CategoryImage key={image} src={image} alt="" />
                  ))}
                </CategoryImageGroup>
              ) : (
                <CategoryImage src={meta.images[0]} alt="" />
              )}
            </CategoryCard>
          );
        })()
      ))}
    </CategoryCards>
  </Card>
);

export default CategoryList;
