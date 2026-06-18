import Image from "next/image";

export default function WarehouseBanner() {
  return (
    <section className="warehouse-banner">
      <Image
        src="/images/warehouse.jpg"
        alt="Centro logístico Nexora"
        width={1600}
        height={900}
        className="warehouse-image"
      />

      <div className="warehouse-overlay">
        <div className="container">
          <span className="section-tag">Operação Internacional</span>

          <h2>
            Cuidamos de toda a cadeia logística para que você foque apenas nas
            vendas.
          </h2>

          <p>
            Fornecedores, inspeção, consolidação de carga, embarque,
            desembaraço aduaneiro e entrega no Brasil.
          </p>
        </div>
      </div>
    </section>
  );
}