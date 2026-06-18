export default function FAQ() {
  const faqs = [
    {
      question: "Preciso importar um contêiner completo?",
      answer:
        "Não. A Nexora trabalha com importações sob demanda, permitindo compras em quantidades menores conforme a necessidade do seu negócio.",
    },
    {
      question: "A Nexora negocia com os fornecedores?",
      answer:
        "Sim. Nossa equipe realiza a busca, negociação e validação dos fornecedores para oferecer segurança e melhores condições.",
    },
    {
      question: "Como acompanho meu pedido?",
      answer:
        "Após o cadastro, você terá acesso à Central do Importador, onde poderá acompanhar todas as etapas da operação.",
    },
    {
      question: "Quem cuida da documentação?",
      answer:
        "Toda a documentação e o processo logístico são administrados pela Nexora.",
    },
    {
      question: "Posso solicitar várias cotações?",
      answer:
        "Sim. Você pode solicitar quantas cotações forem necessárias diretamente pela plataforma.",
    },
  ];

  return (
    <section id="faq" className="faq-section">
      <div className="container">
        <span className="section-tag">Perguntas Frequentes</span>

        <h2>Tire suas principais dúvidas.</h2>

        <div className="faq-list">
          {faqs.map((item, index) => (
            <div className="faq-card" key={index}>
              <h3>{item.question}</h3>
              <p>{item.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}