import Link from "next/link";

const menu = [
  { label: "Dashboard", href: "/importador" },
  { label: "Nova Cotação", href: "/importador/nova-cotacao" },
  { label: "Minhas Cotações", href: "/importador/cotacoes" },
  { label: "Meus Pedidos", href: "/importador/pedidos" },
  { label: "Documentos", href: "/importador/documentos" },
  { label: "Financeiro", href: "/importador/financeiro" },
  { label: "Mensagens", href: "/importador/mensagens" },
  { label: "Perfil", href: "/importador/perfil" },
];

export default function Sidebar() {
  return (
    <aside className="app-sidebar">
      <div className="app-logo">Nexora Imports</div>

      <nav className="app-menu">
        {menu.map((item) => (
          <Link key={item.href} href={item.href}>
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}