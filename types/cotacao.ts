export type StatusCotacao =
  | "recebida"
  | "em_analise"
  | "cotada"
  | "aprovada"
  | "cancelada";

export type Cotacao = {
  id: string;
  cliente_id: string;

  produto: string;

  quantidade: number;

  peso?: string | null;

  medidas?: string | null;

  link_produto?: string | null;

  observacoes?: string | null;

  foto_url?: string | null;

  status: StatusCotacao;

  created_at?: string;
};