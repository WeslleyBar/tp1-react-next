"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import Image from "next/image";

import {
  getFavorites,
  removeFavorite,
} from "@/app/services/favorites";

export default function FavoritesPage() {
  const queryClient = useQueryClient();

  const {
    data: favorites,
    isPending,
    isError,
    error,
  } = useQuery({
    queryKey: ["favorites"],
    queryFn: getFavorites,
  });

  const removeMutation = useMutation({
    mutationFn: removeFavorite,
    onSuccess: () => {
      window.alert("Favorito removido com sucesso!");

      queryClient.invalidateQueries({
        queryKey: ["favorites"],
      });
    },
    onError: () => {
      window.alert("Não foi possível remover o favorito.");
    },
  });

  if (isPending) {
    return (
      <div className="alert alert-info mt-4">
        Carregando favoritos...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="alert alert-danger mt-4">
        Erro ao carregar favoritos: {error.message}
      </div>
    );
  }

  return (
    <section className="py-4">
      <h1 className="mb-4">Produtos favoritos</h1>

      {favorites.length === 0 ? (
        <div className="alert alert-secondary">
          Nenhum produto foi favoritado.
        </div>
      ) : (
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          {favorites.map((product) => {
            const firstPhoto = product.fotos?.[0];

            return (
              <article className="col" key={product.id}>
                <div className="card h-100 shadow-sm">
                  {firstPhoto && (
                    <Image
                      className="card-img-top product-image"
                      src={firstPhoto.src}
                      alt={firstPhoto.titulo || product.nome}
                      width={600}
                      height={400}
                    />
                  )}

                  <div className="card-body d-flex flex-column">
                    <h2 className="h5">{product.nome}</h2>

                    <p className="text-secondary">
                      {product.descricao}
                    </p>

                    <p className="fw-semibold mt-auto">
                      {Number(product.preco).toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                      })}
                    </p>

                    <button
                      className="btn btn-danger"
                      type="button"
                      disabled={removeMutation.isPending}
                      onClick={() => removeMutation.mutate(product.id)}
                    >
                      {removeMutation.isPending
                        ? "Excluindo..."
                        : "Excluir"}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}