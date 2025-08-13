import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Product from "../slideProduct/Product";
import "../categoryPage/categoryPage.css";
import PageTransition from "../PageTransition";
import SlideProductLoading from "../slideProduct/SlideProductLoading";

function CategoryPage() {
  const { category } = useParams();
  const [categoryProducts, setCategoryProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/category/${category}`)
      .then((res) => res.json())
      .then((data) => {
        setCategoryProducts(data.products);
      })
      .catch((error) => console.error(error))
      .finally(() => {
        setIsLoading(false);
      });
  }, [category]);

  console.log(categoryProducts);

  return (
    <PageTransition>
      <div className="category-products">
        {isLoading ? (
          <SlideProductLoading key={category} />
        ) : (
          <div className="container">
            <div className="top-slide">
              <h2>{category} : {categoryProducts.length}</h2>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto,
                explicabo?
              </p>
            </div>
            <div className="products">
              {categoryProducts.map((item, index) => (
                <Product item={item} key={index} />
              ))}
            </div>
          </div>
        )}
      </div>
    </PageTransition>
  );
}

export default CategoryPage;
