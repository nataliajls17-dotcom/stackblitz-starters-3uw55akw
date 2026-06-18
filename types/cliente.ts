export type ClienteStatus = "em_analise" | "aprovado" | "reprovado" | "bloqueado";

export type TipoUsuario = "cliente" | "admin";

export type Cliente = {
  id: string;
  user_id?: string | null;
  nome: string;
  empresa?: string | null;
  cpf_cnpj?: string | null;
  telefone?: string | null;
  email: string;
  endereco_entrega?: string | null;
  status: ClienteStatus;
  tipo_usuario: TipoUsuario;
  created_at?: string;
};