"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  if (pathname === "/login" || pathname === "/register") {
    return null;
  }

  function handleLogout() {
    router.push("/login");
  }

  return (
    <nav className="navbar navbar-expand-lg bg-dark navbar-dark mb-4">
      <div className="container">
        <Link className="navbar-brand fw-bold" href="/">WB Eletrônicos</Link>
        <div className="navbar-nav ms-auto flex-row gap-3">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link" href="/">
                Início
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" href="/cart">
                Carrinho
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" href="/favorites">
                Favoritos
              </Link>
            </li>

            <li className="nav-item ms-lg-2">
              <button
                className="btn btn-outline-light"
                type="button"
                onClick={handleLogout}
              >
                Sair
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
