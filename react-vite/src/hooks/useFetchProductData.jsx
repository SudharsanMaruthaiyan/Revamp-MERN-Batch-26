import React, { useEffect, useState } from "react";

const useFetchProductData = () => {
  const [ProductData, setProductData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const FetchProductData = async () => {
    try {
      setIsLoading(true);
      const res = await fetch("https://dummyjson.com/products");
      const data = await res.json();
      setProductData(data.products);
      setIsLoading(false);
    } catch (error) {
      console.log("Fetch product data error");
    }
  };

  useEffect(() => {
    FetchProductData();
  }, []);

  return { ProductData, isLoading };
};

export default useFetchProductData;
