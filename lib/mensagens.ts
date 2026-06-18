import { supabase } from "./supabase";

export async function listarMensagensPorCliente(clienteId: string) {
  return await supabase
    .from("mensagens")
    .select("*")
    .eq("cliente_id", clienteId)
    .order("created_at", { ascending: false });
}