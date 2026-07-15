import Image from "next/image";
import type { Product } from "@/types/products";

interface ProductCardProps {
  product: Product;
  addToCart: (product: Product) => void;
}

export function ProductCard({ product, addToCart }: ProductCardProps) {
  const firstPhoto = product.fotos[0];
  const price = Number(product.preco);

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
          />
        )}
        <div className="card-body d-flex flex-column">
          <h3 className="h5 card-title">{product.nome}</h3>
          <p className="card-text text-secondary">{product.descricao}</p>
          <p className="fs-5 fw-semibold mt-auto">{price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</p>
          <button className="btn btn-primary" type="button" onClick={() => addToCart(product)}>
            Adicionar no carrinho
          </button>
        </div>
      </div>
    </article>
  );
}
