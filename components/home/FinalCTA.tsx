import Image from "next/image";

import Button from "../ui/Button";

export default function FinalCTA() {
  return (
    <section className="final-cta">
      <Image
        src="/images/cta.jpg"
        alt="Containers"
        fill
        priority
        className="cta-background"
      />

      <div className="cta-overlay" />

      <div className="final-cta-content">
        <h2>Pronto para importar com mais segurança e controle?</h2>

        <p>
          Solicite seu cadastro e acompanhe toda a operação em uma plataforma
          desenvolvida para simplificar a importação internacional.
        </p>

        <Button href="/cadastro">Solicitar cadastro</Button>
      </div>
    </section>
  );
}