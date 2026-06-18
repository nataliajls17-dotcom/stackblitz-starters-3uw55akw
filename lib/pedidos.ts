import { supabase } from "./supabase";

export async function listarPedidosPorCliente(clienteId: string) {
  return await supabase
    .from("pedidos")
    .select("*")
    .eq("cliente_id", clienteId)
    .order("created_at", { ascending: false });
}