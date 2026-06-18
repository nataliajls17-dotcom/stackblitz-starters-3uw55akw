export type Notificacao = {
  id: string;

  cliente_id: string;

  titulo: string;

  mensagem: string;

  lida: boolean;

  created_at?: string;
};