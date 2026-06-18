import { supabase } from "./supabase";
import type { Cotacao } from "../types";

export async function criarCotacao(data: Omit<Cotacao, "id" | "created_at" | "status">) {
  return await supabase.from("cotacoes").insert({
    ...data,
    status: "recebida",
  });
}

export async function listarCotacoesPorCliente(clienteId: string) {
  return await supabase
    .from("cotacoes")
    .select("*")
    .eq("cliente_id", clienteId)
    .order("created_at", { ascending: false });
}

export async function buscarCotacaoPorId(id: string) {
  return await supabase.from("cotacoes").select("*").eq("id", id).single();
}