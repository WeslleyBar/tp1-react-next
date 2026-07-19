import { productsApi } from "./api";
import type { Product } from "@/types/products";

export async function getProducts(): Promise<Product[]> {
  const response = await productsApi.get<Product[]>("/produto");

  return response.data;
}

export async function getProductById(id: string): Promise<Product> {
  const response = await productsApi.get<Product>(`/produto/${id}`);

  return response.data;
}