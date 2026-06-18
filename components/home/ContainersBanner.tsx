import Image from "next/image";

export default function ContainersBanner() {
  return (
    <section className="containers-banner">
      <Image
        src="/images/containers.jpg"
        alt="Containers Nexora"
        width={1600}
        height={900}
        className="containers-image"
      />

      <div className="containers-overlay">
        <h2>
          Seu próximo produto pode estar saindo da China neste momento.
        </h2>

        <p>
          Nós acompanhamos cada etapa até a entrega no seu endereço.
        </p>
      </div>
    </section>
  );
}