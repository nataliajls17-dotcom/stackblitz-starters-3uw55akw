import Card from "../ui/Card";
import SectionTitle from "../ui/SectionTitle";

export default function Problem() {
  return (
    <section className="problem-section">
      <div className="container">
        <SectionTitle
          tag="O problema"
          title="Importar ainda parece distante para a maioria das empresas."
          description="Muitos empreendedores deixam de importar diretamente da China porque acreditam que é necessário investir muito dinheiro, comprar grandes quantidades e entender todo o processo internacional."
        />

        <div className="problem-grid">
          <Card>
            <h3>Alto investimento inicial</h3>
            <p>
              A ideia de precisar comprar grandes volumes ou fechar um
              contêiner inteiro afasta pequenos e médios empresários.
            </p>
          </Card>

          <Card>
            <h3>Processo complexo</h3>
            <p>
              Fornecedores, negociação, documentação, frete internacional e
              entrega no Brasil tornam o processo difícil para quem está
              começando.
            </p>
          </Card>

          <Card>
            <h3>Dependência de intermediários</h3>
            <p>
              Comprar de distribuidores nacionais reduz sua margem de lucro e
              limita o crescimento do seu negócio.
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}