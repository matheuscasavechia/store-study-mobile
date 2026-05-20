import { api } from "@/services";
import React, { useCallback, useEffect, useState } from "react";
import { Layout } from "./Layout";
import { Product } from "./types";

const BLURHASH = "L6PZfSi_.AyE_3t7t7R**0o#DgR4";

export const Controller = (): React.ReactElement => {
  const [products, setProducts] = useState<Product[]>([]);

  const getProducts = useCallback(async () => {
    try {
      const response = await api.get<Product[]>("/products");
      if (response.status === 200) {
        setProducts(response.data);
      }
      return response.data;
    } catch (error) {
      console.error(error);
      return [];
    }
  }, []);

  useEffect(() => {
    getProducts();
  }, [getProducts]);

  return <Layout products={products} />;
};
