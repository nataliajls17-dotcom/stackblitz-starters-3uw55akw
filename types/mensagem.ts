export type Mensagem = {
  id: string;

  cliente_id: string;

  remetente: "cliente" | "admin";

  mensagem: string;

  created_at?: string;
};