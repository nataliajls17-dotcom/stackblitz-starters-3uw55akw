import Image from "next/image";

import Card from "../ui/Card";
import SectionTitle from "../ui/SectionTitle";

export default function Solution() {
  return (
    <section className="solution-section">
      <div className="container solution-grid">

        <div>

          <SectionTitle
            tag="A solução"
            title="Você vende. A Nexora cuida de toda a importação."
            description="Nossa equipe acompanha cada etapa da operação internacional para que você possa focar apenas no crescimento da sua empresa."
          />

          <div className="solution-list">

            <Card>
              ✔ Busca e negociação com fornecedores
            </Card>

            <Card>
              ✔ Cotação completa e transparente
            </Card>

            <Card>
              ✔ Logística internacional
            </Card>

            <Card>
              ✔ Desembaraço aduaneiro
            </Card>

            <Card>
              ✔ Entrega da mercadoria no Brasil
            </Card>

          </div>

        </div>

        <div className="solution-image-card">

          <Image
            src="/images/warehouse.jpg"
            alt="Centro logístico Nexora"
            width={900}
            height={700}
            className="solution-image"
          />

        </div>

      </div>
    </section>
  );
}