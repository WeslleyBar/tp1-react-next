"use client";

import Image from "next/image";
import { useMutation } from "@tanstack/react-query";

import type { Product } from "@/types/products";
import { addFavorite } from "@/app/services/favorites";
import { useRouter } from "next/navigation";

interface ProductCardProps {
  product: Product;
  addToCart: (product: Product) => void;
}

export function ProductCard({
  product,
  addToCart,
}: ProductCardProps) {
  const firstPhoto = product.fotos[0];
  const price = Number(product.preco);
  const router = useRouter();

  const favoriteMutation = useMutation({
    mutationFn: addFavorite,
    onSuccess: () => {
      window.alert("Produto adicionado aos favoritos!");
    },
    onError: () => {
      window.alert("Não foi possível favoritar o produto.");
    },
  });

  function handleFavorite() {
    favoriteMutation.mutate(product);
  }

  function viewProductDetails() {
  router.push(`/product/${product.id}`);
}

  return (
    <article className="col">
      <div className="card h-100 shadow-sm">
        {firstPhoto && (
         <Image
  className="card-img-top product-image"
  src={firstPhoto.src}
  alt={firstPhoto.titulo || product.nome}
  width={600}
  height={400}
  onClick={viewProductDetails}
  style={{ cursor: "pointer" }}
/>
        )}

        <div className="card-body d-flex flex-column">
          <h3 className="h5 card-title">{product.nome}</h3>

          <p className="card-text text-secondary">
            {product.descricao}
          </p>

          <p className="fs-5 fw-semibold mt-auto">
            {price.toLocaleString("pt-BR", {
              style: "currency",
              currency: "BRL",
            })}
          </p>

          <div className="d-grid gap-2">
            <button
              className="btn btn-primary"
              type="button"
              onClick={() => addToCart(product)}
            >
              Adicionar no carrinho
            </button>

            <button
              className="btn btn-outline-danger"
              type="button"
              onClick={handleFavorite}
              disabled={favoriteMutation.isPending}
            >
              {favoriteMutation.isPending
                ? "Favoritando..."
                : "Favoritar"}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}