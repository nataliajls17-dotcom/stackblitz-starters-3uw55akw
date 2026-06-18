import Link from "next/link";

export default function Navbar() {
  return (
    <header className="navbar">
      <Link href="/" className="navbar-logo">
        Nexora Imports
      </Link>

      <nav className="navbar-menu">
        <a href="#como-funciona">Como funciona</a>
        <a href="#faq">FAQ</a>
        <Link href="/login">Entrar</Link>
      </nav>

      <Link href="/cadastro" className="navbar-button">
        Criar conta
      </Link>
    </header>
  );
}