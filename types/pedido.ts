export type StatusPedido =
  | "pedido_criado"
  | "pagamento_confirmado"
  | "comprado"
  | "em_producao"
  | "embarcado"
  | "chegou_brasil"
  | "em_transporte"
  | "entregue";

export type Pedido = {
  id: string;

  cliente_id: string;

  cotacao_id: string;

  produto: string;

  valor_total: number;

  entrada: number;

  saldo: number;

  status: StatusPedido;

  created_at?: string;
};