import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import { KeyboardAvoidingView, Modal, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { Swipeable } from "react-native-gesture-handler";
import { cargar, guardar } from "../../storage";

type Movimiento = {
  id: string;
  nombre: string;
  monto: string;
  tipo: "ingreso" | "gasto" | "ahorro";
  fecha: string;
};

const iconosPorTipo = {
  ingreso: "arrow-down-circle-outline",
  gasto:   "arrow-up-circle-outline",
  ahorro:  "wallet-outline",
};

export default function HomeScreen() {
  const [movimientos, setMovimientos] = useState<Movimiento[]>([
    { id: "1", nombre: "Superama",     monto: "680",  tipo: "gasto",   fecha: "Hoy · 10:24 am"   },
    { id: "2", nombre: "Nómina marzo", monto: "8200", tipo: "ingreso", fecha: "Ayer · 8:00 am"   },
    { id: "3", nombre: "Rest. Alcalde",monto: "920",  tipo: "gasto",   fecha: "Mar 24 · 2:15 pm" },
    { id: "4", nombre: "Netflix",      monto: "219",  tipo: "gasto",   fecha: "Mar 22 · 12:00am" },
  ]);

  const [modalVisible, setModalVisible] = useState(false);
  const [nombre, setNombre] = useState("");
  const [monto, setMonto] = useState("");
  const [tipo, setTipo] = useState<"ingreso" | "gasto" | "ahorro">("gasto");
  const [editandoId, setEditandoId] = useState<string | null>(null);

  useEffect(() => {
    cargar('movimientos').then((data) => {
      if (data) setMovimientos(data);
    });
  }, []);

  useEffect(() => {
    guardar('movimientos', movimientos);
  }, [movimientos]);

  const totalIngresos = movimientos
    .filter(m => m.tipo === "ingreso")
    .reduce((acc, m) => acc + parseFloat(m.monto), 0);

  const totalGastos = movimientos
    .filter(m => m.tipo === "gasto")
    .reduce((acc, m) => acc + parseFloat(m.monto), 0);

  const totalAhorros = movimientos
    .filter(m => m.tipo === "ahorro")
    .reduce((acc, m) => acc + parseFloat(m.monto), 0);

  const saldoTotal = totalIngresos - totalGastos;

  function registrarMovimiento() {
    if (!nombre || !monto) return;
    if (editandoId) {
      setMovimientos(movimientos.map(m =>
        m.id === editandoId ? { ...m, nombre, monto, tipo } : m
      ));
      setEditandoId(null);
    } else {
      const nuevo: Movimiento = {
        id: Date.now().toString(),
        nombre,
        monto,
        tipo,
        fecha: "Ahora",
      };
      setMovimientos([nuevo, ...movimientos]);
    }
    setModalVisible(false);
    setNombre("");
    setMonto("");
    setTipo("gasto");
  }

  return (
    <ScrollView style={s.screen} contentContainerStyle={s.content}>

      {/* Header */}
      <View style={s.header}>
        <View>
          <Text style={s.greeting}>Buenos días</Text>
          <Text style={s.name}>Andrea Ruiz</Text>
        </View>
        <View style={s.avatar}>
          <Text style={s.avatarText}>AR</Text>
        </View>
      </View>

      {/* Balance */}
      <View style={s.card}>
        <Text style={s.cardLabel}>Saldo total</Text>
        <Text style={s.cardAmount}>${saldoTotal.toLocaleString()}</Text>
        <View style={s.cardDivider} />
        <View style={s.cardRow}>
          <View style={s.cardSubItem}>
            <Text style={s.cardSubLabel}>Ingresos</Text>
            <Text style={s.cardSubValue}>+${totalIngresos.toLocaleString()}</Text>
          </View>
          <View style={s.cardVDivider} />
          <View style={s.cardSubItem}>
            <Text style={s.cardSubLabel}>Gastos</Text>
            <Text style={s.cardSubValue}>-${totalGastos.toLocaleString()}</Text>
          </View>
          <View style={s.cardVDivider} />
          <View style={s.cardSubItem}>
            <Text style={s.cardSubLabel}>Ahorros</Text>
            <Text style={s.cardSubValue}>+${totalAhorros.toLocaleString()}</Text>
          </View>
        </View>
      </View>

      {/* Botón registrar */}
      <TouchableOpacity style={s.registerBtn} onPress={() => setModalVisible(true)}>
        <Ionicons name="add-circle-outline" size={20} color="#F5F3EE" />
        <Text style={s.registerText}>Registrar movimiento</Text>
      </TouchableOpacity>

      {/* Últimos movimientos */}
      <View style={s.sectionHeader}>
        <Text style={s.sectionTitle}>Últimos movimientos</Text>
      </View>

      {movimientos.map((m) => (
        <Swipeable
          key={m.id}
          renderRightActions={() => (
            <View style={s.swipeActions}>
              <TouchableOpacity
                style={s.swipeBtnEdit}
                onPress={() => {
                  setNombre(m.nombre);
                  setMonto(m.monto);
                  setTipo(m.tipo);
                  setEditandoId(m.id);
                  setModalVisible(true);
                }}
              >
                <Ionicons name="pencil-outline" size={18} color="#F5F3EE" />
                <Text style={s.swipeBtnText}>Editar</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={s.swipeBtnDelete}
                onPress={() => setMovimientos(movimientos.filter(x => x.id !== m.id))}
              >
                <Ionicons name="trash-outline" size={18} color="#F5F3EE" />
                <Text style={s.swipeBtnText}>Eliminar</Text>
              </TouchableOpacity>
            </View>
          )}
        >
          <View style={s.txRow}>
            <View style={s.txIcon}>
              <Ionicons name={iconosPorTipo[m.tipo] as any} size={16} color="#1A1A18" />
            </View>
            <View style={s.txInfo}>
              <Text style={s.txName}>{m.nombre}</Text>
              <Text style={s.txDate}>{m.fecha}</Text>
            </View>
            <Text style={[s.txAmount, m.tipo === "ingreso" ? s.green : m.tipo === "ahorro" ? s.amber : s.red]}>
              {m.tipo === "ingreso" ? "+" : "-"}${parseFloat(m.monto).toLocaleString()}
            </Text>
          </View>
        </Swipeable>
      ))}

      {/* Modal registrar movimiento */}
      <Modal visible={modalVisible} animationType="slide" transparent>
        <View style={s.modalOverlay}>
          <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"}>
            <View style={s.modalCard}>
            <Text style={s.modalTitle}>Nuevo movimiento</Text>

            <Text style={s.inputLabel}>Tipo</Text>
            <View style={s.tipoRow}>
              {(["gasto", "ingreso", "ahorro"] as const).map((t) => (
                <TouchableOpacity
                  key={t}
                  style={[s.tipoBtn, tipo === t && s.tipoBtnActive]}
                  onPress={() => setTipo(t)}
                >
                  <Text style={[s.tipoBtnText, tipo === t && s.tipoBtnTextActive]}>
                    {t.charAt(0).toUpperCase() + t.slice(1)}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={s.inputLabel}>Descripción</Text>
            <TextInput
              style={s.input}
              placeholder="Ej. Supermercado"
              value={nombre}
              onChangeText={setNombre}
              placeholderTextColor="#7A7972"
            />

            <Text style={s.inputLabel}>Monto</Text>
            <TextInput
              style={s.input}
              placeholder="Ej. 500"
              value={monto}
              onChangeText={setMonto}
              keyboardType="decimal-pad"
              placeholderTextColor="#7A7972"
            />

            <TouchableOpacity style={s.guardarBtn} onPress={registrarMovimiento}>
              <Text style={s.guardarText}>Guardar</Text>
            </TouchableOpacity>

            <TouchableOpacity style={s.cancelarBtn} onPress={() => setModalVisible(false)}>
              <Text style={s.cancelarText}>Cancelar</Text>
            </TouchableOpacity>

          </View>
          </KeyboardAvoidingView>
        </View>
      </Modal>

    </ScrollView>
  );
}

const s = StyleSheet.create({
  screen:            { flex: 1, backgroundColor: "#F5F3EE" },
  content:           { padding: 20, paddingTop: 60 },
  header:            { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 24 },
  greeting:          { fontSize: 12, color: "#7A7972", textTransform: "uppercase", letterSpacing: 1 },
  name:              { fontSize: 22, fontWeight: "500", color: "#1A1A18", marginTop: 2 },
  avatar:            { width: 38, height: 38, borderRadius: 19, backgroundColor: "#1A1A18", alignItems: "center", justifyContent: "center" },
  avatarText:        { color: "#F5F3EE", fontSize: 13, fontWeight: "500" },
  card:              { backgroundColor: "#1A1A18", borderRadius: 24, padding: 24, marginBottom: 20 },
  cardLabel:         { color: "rgba(245,243,238,0.5)", fontSize: 11, letterSpacing: 1, textTransform: "uppercase", marginBottom: 8 },
  cardAmount:        { color: "#F5F3EE", fontSize: 40, fontWeight: "300", marginBottom: 20 },
  cardDivider:       { height: 1, backgroundColor: "rgba(245,243,238,0.12)", marginBottom: 16 },
  cardRow:           { flexDirection: "row", alignItems: "center" },
  cardVDivider:      { width: 1, height: 30, backgroundColor: "rgba(245,243,238,0.12)", marginHorizontal: 14 },
  cardSubItem:       { flex: 1 },
  cardSubLabel:      { color: "rgba(245,243,238,0.45)", fontSize: 10, textTransform: "uppercase", marginBottom: 3 },
  cardSubValue:      { color: "#F5F3EE", fontSize: 14, fontWeight: "500" },
  registerBtn:       { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, backgroundColor: "#1A1A18", borderRadius: 16, padding: 16, marginBottom: 24 },
  registerText:      { color: "#F5F3EE", fontSize: 14, fontWeight: "500" },
  sectionHeader:     { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
  sectionTitle:      { fontSize: 13, fontWeight: "500", color: "#1A1A18" },
  txRow:             { flexDirection: "row", alignItems: "center", backgroundColor: "#fff", borderRadius: 12, padding: 12, marginBottom: 6, borderWidth: 0.5, borderColor: "rgba(26,26,24,0.1)" },
  txIcon:            { width: 36, height: 36, borderRadius: 10, backgroundColor: "#F5F3EE", alignItems: "center", justifyContent: "center", marginRight: 12 },
  txInfo:            { flex: 1 },
  txName:            { fontSize: 13, fontWeight: "500", color: "#1A1A18" },
  txDate:            { fontSize: 11, color: "#7A7972", marginTop: 1 },
  txAmount:          { fontSize: 13, fontWeight: "500" },
  green:             { color: "#3B6D11" },
  red:               { color: "#A32D2D" },
  amber:             { color: "#854F0B" },
  modalOverlay:      { flex: 1, backgroundColor: "rgba(0,0,0,0.4)", justifyContent: "flex-end" },
  modalCard:         { backgroundColor: "#FDFCFA", borderRadius: 24, padding: 24, paddingBottom: 40 },
  modalTitle:        { fontSize: 18, fontWeight: "500", color: "#1A1A18", marginBottom: 20 },
  inputLabel:        { fontSize: 12, color: "#7A7972", marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.5 },
  input:             { backgroundColor: "#F5F3EE", borderRadius: 12, padding: 14, fontSize: 14, color: "#1A1A18", marginBottom: 16 },
  tipoRow:           { flexDirection: "row", gap: 8, marginBottom: 20 },
  tipoBtn:           { flex: 1, padding: 12, borderRadius: 12, backgroundColor: "#F5F3EE", alignItems: "center" },
  tipoBtnActive:     { backgroundColor: "#1A1A18" },
  tipoBtnText:       { fontSize: 13, color: "#7A7972", fontWeight: "500" },
  tipoBtnTextActive: { color: "#F5F3EE" },
  guardarBtn:        { backgroundColor: "#1A1A18", borderRadius: 16, padding: 16, alignItems: "center", marginBottom: 10 },
  guardarText:       { color: "#F5F3EE", fontSize: 14, fontWeight: "500" },
  cancelarBtn:       { padding: 12, alignItems: "center" },
  cancelarText:      { color: "#7A7972", fontSize: 14 },
  swipeActions:      { flexDirection: "row", marginBottom: 6 },
  swipeBtnEdit:      { backgroundColor: "#185FA5", justifyContent: "center", alignItems: "center", width: 70, gap: 4, borderRadius: 12 },
  swipeBtnDelete:    { backgroundColor: "#A32D2D", justifyContent: "center", alignItems: "center", width: 70, gap: 4, borderRadius: 12 },
  swipeBtnText:      { color: "#F5F3EE", fontSize: 11, fontWeight: "500" },
});