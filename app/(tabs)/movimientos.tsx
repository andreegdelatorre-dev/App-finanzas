import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

type Filtro = "Todos" | "Ingresos" | "Gastos" | "Ahorros";

const transactions = [
  { id: "1", icon: "cart-outline",        name: "Superama",      category: "Alimentos",   date: "Hoy · 10:24 am",   amount: "-$680",   tipo: "gasto"   },
  { id: "2", icon: "briefcase-outline",   name: "Nómina marzo",  category: "Ingresos",    date: "Ayer · 8:00 am",   amount: "+$8,200", tipo: "ingreso" },
  { id: "3", icon: "restaurant-outline",  name: "Rest. Alcalde", category: "Restaurante", date: "Mar 24 · 2:15 pm", amount: "-$920",   tipo: "gasto"   },
  { id: "4", icon: "play-circle-outline", name: "Netflix",       category: "Servicios",   date: "Mar 22 · 12:00am", amount: "-$219",   tipo: "gasto"   },
  { id: "5", icon: "cart-outline",        name: "Liverpool",     category: "Compras",     date: "Mar 25 · 3:00 pm", amount: "-$2,340", tipo: "gasto"   },
  { id: "6", icon: "car-outline",         name: "Gasolinería",   category: "Transporte",  date: "Mar 23 · 11:00am", amount: "-$800",   tipo: "gasto"   },
  { id: "7", icon: "wallet-outline",      name: "Ahorro mensual",category: "Ahorros",     date: "Mar 20 · 9:00am",  amount: "+$1,000", tipo: "ahorro"  },
];

const filtroMap: Record<Filtro, string> = {
  Todos:    "todos",
  Ingresos: "ingreso",
  Gastos:   "gasto",
  Ahorros:  "ahorro",
};

export default function MovimientosScreen() {
  const [filtroActivo, setFiltroActivo] = useState<Filtro>("Todos");

  const movimientosFiltrados = filtroActivo === "Todos"
    ? transactions
    : transactions.filter(t => t.tipo === filtroMap[filtroActivo]);

  return (
    <ScrollView style={s.screen} contentContainerStyle={s.content}>

      <Text style={s.title}>Movimientos</Text>

      {/* Filtros */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={s.filtersScroll}>
        <View style={s.filters}>
          {(["Todos", "Ingresos", "Gastos", "Ahorros"] as Filtro[]).map((f) => (
            <TouchableOpacity
              key={f}
              style={[s.filter, filtroActivo === f && s.filterActive]}
              onPress={() => setFiltroActivo(f)}
            >
              <Text style={[s.filterText, filtroActivo === f && s.filterTextActive]}>{f}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Lista filtrada */}
      {movimientosFiltrados.length === 0 ? (
        <View style={s.empty}>
          <Ionicons name="file-tray-outline" size={40} color="#7A7972" />
          <Text style={s.emptyText}>Sin movimientos</Text>
        </View>
      ) : (
        movimientosFiltrados.map((tx) => (
          <View key={tx.id} style={s.txRow}>
            <View style={s.txIcon}>
              <Ionicons name={tx.icon as any} size={16} color="#1A1A18" />
            </View>
            <View style={s.txInfo}>
              <Text style={s.txName}>{tx.name}</Text>
              <Text style={s.txDate}>{tx.category} · {tx.date}</Text>
            </View>
            <Text style={[s.txAmount, tx.tipo === "ingreso" ? s.green : tx.tipo === "ahorro" ? s.amber : s.red]}>
              {tx.amount}
            </Text>
          </View>
        ))
      )}

    </ScrollView>
  );
}

const s = StyleSheet.create({
  screen:          { flex: 1, backgroundColor: "#F5F3EE" },
  content:         { padding: 20, paddingTop: 60 },
  title:           { fontSize: 22, fontWeight: "500", color: "#1A1A18", marginBottom: 20 },
  filtersScroll:   { marginBottom: 20 },
  filters:         { flexDirection: "row", gap: 8 },
  filter:          { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, backgroundColor: "#fff", borderWidth: 0.5, borderColor: "rgba(26,26,24,0.1)" },
  filterActive:    { backgroundColor: "#1A1A18" },
  filterText:      { fontSize: 13, color: "#7A7972" },
  filterTextActive:{ color: "#F5F3EE" },
  txRow:           { flexDirection: "row", alignItems: "center", backgroundColor: "#fff", borderRadius: 12, padding: 12, marginBottom: 6, borderWidth: 0.5, borderColor: "rgba(26,26,24,0.1)" },
  txIcon:          { width: 36, height: 36, borderRadius: 10, backgroundColor: "#F5F3EE", alignItems: "center", justifyContent: "center", marginRight: 12 },
  txInfo:          { flex: 1 },
  txName:          { fontSize: 13, fontWeight: "500", color: "#1A1A18" },
  txDate:          { fontSize: 11, color: "#7A7972", marginTop: 1 },
  txAmount:        { fontSize: 13, fontWeight: "500" },
  green:           { color: "#3B6D11" },
  red:             { color: "#A32D2D" },
  amber:           { color: "#854F0B" },
  empty:           { alignItems: "center", marginTop: 60, gap: 12 },
  emptyText:       { fontSize: 14, color: "#7A7972" },
});