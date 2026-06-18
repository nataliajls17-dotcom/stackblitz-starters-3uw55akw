import { supabase } from "./supabase";

export async function listarDocumentosPorCliente(clienteId: string) {
  return await supabase
    .from("documentos")
    .select("*")
    .eq("cliente_id", clienteId)
    .order("created_at", { ascending: false });
}