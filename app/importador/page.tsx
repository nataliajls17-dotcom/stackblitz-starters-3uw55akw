import Sidebar from "../../components/layout/Sidebar";
import Header from "../../components/layout/Header";
import Card from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";

export default function ImportadorPage() {
  return (
    <main className="app-shell">
      <Sidebar />

      <section className="app-main">
        <Header />

        <div className="app-content">
          <div className="page-header">
            <div>
              <span className="section-tag">Central do Importador</span>
              <h1>Dashboard</h1>
              <p>Bem-vindo à sua área exclusiva da Nexora Imports.</p>
            </div>

            <Button href="/importador/nova-cotacao">
              Nova cotação
            </Button>
          </div>

          <div className="dashboard-grid">
            <Card>
              <span>Cotações em andamento</span>
              <strong>0</strong>
            </Card>

            <Card>
              <span>Pedidos ativos</span>
              <strong>0</strong>
            </Card>

            <Card>
              <span>Documentos</span>
              <strong>0</strong>
            </Card>
          </div>

          <div className="dashboard-section">
            <Card>
              <div className="dashboard-card-header">
                <h2>Últimas atualizações</h2>
                <Badge label="Em breve" variant="warning" />
              </div>

              <p>
                Aqui o cliente verá atualizações sobre cotações, pedidos,
                documentos e status da importação.
              </p>
            </Card>

            <Card>
              <div className="dashboard-card-header">
                <h2>Status da operação</h2>
                <Badge label="Online" variant="success" />
              </div>

              <p>
                A Central do Importador está pronta para receber os próximos
                módulos da plataforma.
              </p>
            </Card>
          </div>
        </div>
      </section>
    </main>
  );
}