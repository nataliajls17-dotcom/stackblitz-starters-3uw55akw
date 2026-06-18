import { supabase } from "./supabase";

export async function listarNotificacoesPorCliente(clienteId: string) {
  return await supabase
    .from("notificacoes")
    .select("*")
    .eq("cliente_id", clienteId)
    .order("created_at", { ascending: false });
}