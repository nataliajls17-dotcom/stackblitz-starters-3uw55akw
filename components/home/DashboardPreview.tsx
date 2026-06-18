import Image from "next/image";

import Badge from "../ui/Badge";
import Card from "../ui/Card";
import SectionTitle from "../ui/SectionTitle";

export default function DashboardPreview() {
  return (
    <section className="platform-section">
      <div className="platform-container">
        <div className="platform-text">
          <SectionTitle
            tag="Nexora Platform"
            title="Uma central completa para acompanhar suas importações."
            description="O cliente acompanha cotações, pedidos, documentos, mensagens, financeiro e status da operação em uma plataforma própria."
          />

          <div className="platform-feature-list">
            <Card>✔ Cotações em tempo real</Card>
            <Card>✔ Pedidos e status de importação</Card>
            <Card>✔ Documentos centralizados</Card>
            <Card>✔ Comunicação com a Nexora</Card>
          </div>
        </div>

        <div className="platform-mockup-wrap">
          <div className="platform-floating-card floating-top">
            <Badge variant="green">Online</Badge>
            <strong>Pedido #1024</strong>
            <span>Em produção</span>
          </div>

          <div className="platform-image-card">
            <Image
              src="/images/dashboard.jpg"
              alt="Mockup da plataforma Nexora"
              width={1200}
              height={800}
              className="platform-image"
            />
          </div>

          <div className="platform-floating-card floating-bottom">
            <Badge>Nova cotação</Badge>
            <strong>Fornecedor validado</strong>
            <span>Proposta em análise</span>
          </div>
        </div>
      </div>
    </section>
  );
}