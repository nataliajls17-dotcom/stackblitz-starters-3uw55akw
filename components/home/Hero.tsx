import Badge from "../ui/Badge";
import Button from "../ui/Button";
import GlassCard from "../ui/GlassCard";
import ProgressBar from "../ui/ProgressBar";

export default function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-container">
        {/* ESQUERDA */}

        <div className="hero-content">
          <Badge>
            Importação inteligente da China
          </Badge>

          <h1>
            Importe da China com a segurança de uma
            <span> plataforma profissional.</span>
          </h1>

          <p>
            A Nexora conecta sua empresa aos melhores fornecedores,
            acompanha toda a operação internacional e entrega sua
            mercadoria no Brasil com total transparência.
          </p>

          <div className="hero-actions">
            <Button href="/cadastro">
              Solicitar cadastro
            </Button>

            <Button
              href="#como-funciona"
              variant="ghost"
            >
              Como funciona
            </Button>
          </div>
        </div>

        {/* DIREITA */}

        <GlassCard>
          <div className="platform-card-top">

            <div>

              <strong>
                NEXORA PLATFORM
              </strong>

              <span>
                Operação em andamento
              </span>

            </div>

            <span className="live-dot"></span>

          </div>

          <div className="progress-list">

            <ProgressBar
              label="Cotação"
              progress={100}
            />

            <ProgressBar
              label="Fornecedor"
              progress={85}
            />

            <ProgressBar
              label="Produção"
              progress={65}
            />

            <ProgressBar
              label="Embarque"
              progress={45}
            />

            <ProgressBar
              label="Brasil"
              progress={20}
            />

            <ProgressBar
              label="Entrega"
              progress={0}
            />

          </div>

          <div className="hero-card-footer">

            <strong>
              Economia estimada
            </strong>

            <p>
              Clientes Nexora costumam aumentar suas margens entre
              <strong> 20% e 50%</strong>.
            </p>

          </div>

        </GlassCard>

      </div>
    </section>
  );
}