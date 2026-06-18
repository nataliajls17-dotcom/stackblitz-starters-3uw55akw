import StatCard from "../ui/StatCard";

export default function TrustBar() {
  return (
    <section className="trustbar">
      <StatCard
        value="500+"
        label="Fornecedores"
        description="Busca sob demanda"
      />

      <StatCard
        value="12+"
        label="Países"
        description="Conexão internacional"
      />

      <StatCard
        value="20% a 50%"
        label="Margem"
        description="Potencial de melhora"
      />

      <StatCard
        value="100%"
        label="Acompanhamento"
        description="Operação monitorada"
      />
    </section>
  );
}