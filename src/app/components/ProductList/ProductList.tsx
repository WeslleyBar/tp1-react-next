"use client";

import { useQuery } from "@tanstack/react-query";

import { getProducts } from "@/app/services/products";
import { ProductCard } from "@/app/components/ProductCard/ProductCard";
import type { Product } from "@/types/products";

interface ProductListProps {
  addToCart: (product: Product) => void;
}

export function ProductList({ addToCart }: ProductListProps) {
  const {
    data: products,
    isPending,
    isError,
    error,
  } = useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });

  if (isPending) {
    return (
      <div className="alert alert-info" role="alert">
        Carregando produtos...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="alert alert-danger" role="alert">
        Erro ao carregar os produtos: {error.message}
      </div>
    );
  }

  return (
    <section>
      <h2 className="mb-4">Produtos disponíveis</h2>

      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            addToCart={addToCart}
          />
        ))}
      </div>
    </section>
  );
}