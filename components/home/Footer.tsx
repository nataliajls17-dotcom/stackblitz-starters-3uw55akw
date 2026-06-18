import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <strong>Nexora Imports</strong>
          <p>Sua conexão direta com a China.</p>
        </div>

        <div>
          <h4>Navegação</h4>
          <Link href="/">Home</Link>
          <a href="#como-funciona">Como funciona</a>
          <a href="#faq">FAQ</a>
        </div>

        <div>
          <h4>Plataforma</h4>
          <Link href="/login">Entrar</Link>
          <Link href="/cadastro">Criar conta</Link>
        </div>
      </div>

      <div className="footer-bottom">
        © 2026 Nexora Imports. Todos os direitos reservados.
      </div>
    </footer>
  );
}