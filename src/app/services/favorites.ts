import { favoritesApi } from "./api";
import type { Product } from "@/types/products";

export async function getFavorites(): Promise<Product[]> {
  const response = await favoritesApi.get<Product[]>("/favoritos");
  return response.data;
}

export async function addFavorite(product: Product): Promise<Product> {
  const response = await favoritesApi.post<Product>("/favoritos", product);
  return response.data;
}

export async function removeFavorite(id: string): Promise<void> {
  await favoritesApi.delete(`/favoritos/${id}`);
}