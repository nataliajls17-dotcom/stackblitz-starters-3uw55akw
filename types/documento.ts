export type TipoDocumento =
  | "invoice"
  | "packing_list"
  | "bl"
  | "comprovante"
  | "outro";

export type Documento = {
  id: string;

  pedido_id: string;

  cliente_id: string;

  nome: string;

  arquivo_url: string;

  tipo: TipoDocumento;

  created_at?: string;
};