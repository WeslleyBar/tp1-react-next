import Link from "next/link";

export function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-dark navbar-dark mb-4">
      <div className="container">
        <Link className="navbar-brand fw-bold" href="/">WA Loja</Link>
        <div className="navbar-nav ms-auto flex-row gap-3">
          <Link className="nav-link" href="/">Início</Link>
          <Link className="nav-link" href="/cart">Carrinho</Link>
        </div>
      </div>
    </nav>
  );
}
