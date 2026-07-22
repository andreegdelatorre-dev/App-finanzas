import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import { KeyboardAvoidingView, Modal, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { cargar, guardar } from "../../storage";

type Tarjeta = {
  id: string;
  nombre: string;
  numero: string;
  banco: string;
  tipo: "debito" | "credito";
};

export default function TarjetasScreen() {
  const [tarjetas, setTarjetas] = useState<Tarjeta[]>([
    { id: "1", nombre: "BBVA Débito",       numero: "4821", banco: "BBVA",      tipo: "debito"  },
    { id: "2", nombre: "Santander Crédito", numero: "3390", banco: "Santander", tipo: "credito" },
  ]);
  const [modalVisible, setModalVisible] = useState(false);
  const [nombre, setNombre] = useState("");
  const [numero, setNumero] = useState("");
  const [banco, setBanco] = useState("");
  const [tipo, setTipo] = useState<"debito" | "credito">("debito");

  useEffect(() => {
    cargar('tarjetas').then((data) => {
      if (data) setTarjetas(data);
    });
  }, []);

  useEffect(() => {
    guardar('tarjetas', tarjetas);
  }, [tarjetas]);

  function agregarTarjeta() {
    if (!nombre || !numero || !banco) return;
    const nueva: Tarjeta = {
      id: Date.now().toString(),
      nombre,
      numero,
      banco,
      tipo,
    };
    setTarjetas([...tarjetas, nueva]);
    setModalVisible(false);
    setNombre("");
    setNumero("");
    setBanco("");
    setTipo("debito");
  }

  return (
    <ScrollView style={s.screen} contentContainerStyle={s.content}>

      <View style={s.header}>
        <Text style={s.title}>Mis tarjetas</Text>
        <TouchableOpacity style={s.addBtn} onPress={() => setModalVisible(true)}>
          <Ionicons name="add" size={20} color="#F5F3EE" />
        </TouchableOpacity>
      </View>

      {tarjetas.map((t, i) => (
        <View key={t.id} style={[s.card, { backgroundColor: i % 2 === 0 ? "#1A1A18" : "#3B3B39" }]}>
          <View style={s.cardChip} />
          <Text style={s.cardNumero}>•••• •••• •••• {t.numero}</Text>
          <View style={s.cardFooter}>
            <View>
              <Text style={s.cardSubLabel}>Tarjeta</Text>
              <Text style={s.cardNombre}>{t.nombre}</Text>
            </View>
            <View style={{ alignItems: "flex-end" }}>
              <Text style={s.cardSubLabel}>Banco</Text>
              <Text style={s.cardNombre}>{t.banco}</Text>
            </View>
          </View>
        </View>
      ))}

      <TouchableOpacity style={s.agregarBtn} onPress={() => setModalVisible(true)}>
        <Ionicons name="add-circle-outline" size={20} color="#1A1A18" />
        <Text style={s.agregarText}>Agregar tarjeta</Text>
      </TouchableOpacity>

      <Modal visible={modalVisible} animationType="slide" transparent>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
          <View style={s.modalOverlay}>
            <View style={s.modalCard}>
              <Text style={s.modalTitle}>Nueva tarjeta</Text>

              <Text style={s.inputLabel}>Nombre</Text>
              <TextInput
                style={s.input}
                placeholder="Ej. BBVA Débito"
                value={nombre}
                onChangeText={setNombre}
                placeholderTextColor="#7A7972"
              />

              <Text style={s.inputLabel}>Banco</Text>
              <TextInput
                style={s.input}
                placeholder="Ej. BBVA, Santander"
                value={banco}
                onChangeText={setBanco}
                placeholderTextColor="#7A7972"
              />

              <Text style={s.inputLabel}>Últimos 4 dígitos</Text>
              <TextInput
                style={s.input}
                placeholder="Ej. 4821"
                value={numero}
                onChangeText={setNumero}
                keyboardType="number-pad"
                maxLength={4}
                placeholderTextColor="#7A7972"
              />

              <Text style={s.inputLabel}>Tipo</Text>
              <View style={s.tipoRow}>
                <TouchableOpacity
                  style={[s.tipoBtn, tipo === "debito" && s.tipoBtnActive]}
                  onPress={() => setTipo("debito")}
                >
                  <Text style={[s.tipoBtnText, tipo === "debito" && s.tipoBtnTextActive]}>Débito</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[s.tipoBtn, tipo === "credito" && s.tipoBtnActive]}
                  onPress={() => setTipo("credito")}
                >
                  <Text style={[s.tipoBtnText, tipo === "credito" && s.tipoBtnTextActive]}>Crédito</Text>
                </TouchableOpacity>
              </View>

              <TouchableOpacity style={s.guardarBtn} onPress={agregarTarjeta}>
                <Text style={s.guardarText}>Guardar tarjeta</Text>
              </TouchableOpacity>

              <TouchableOpacity style={s.cancelarBtn} onPress={() => setModalVisible(false)}>
                <Text style={s.cancelarText}>Cancelar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>

    </ScrollView>
  );
}

const s = StyleSheet.create({
  screen:            { flex: 1, backgroundColor: "#F5F3EE" },
  content:           { padding: 20, paddingTop: 60 },
  header:            { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 20 },
  title:             { fontSize: 22, fontWeight: "500", color: "#1A1A18" },
  addBtn:            { width: 36, height: 36, borderRadius: 18, backgroundColor: "#1A1A18", alignItems: "center", justifyContent: "center" },
  card:              { borderRadius: 20, padding: 22, marginBottom: 12 },
  cardChip:          { width: 28, height: 20, borderWidth: 1.5, borderColor: "rgba(245,243,238,0.4)", borderRadius: 4, marginBottom: 20 },
  cardNumero:        { fontSize: 14, letterSpacing: 2, color: "rgba(245,243,238,0.7)", marginBottom: 16 },
  cardFooter:        { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-end" },
  cardSubLabel:      { fontSize: 10, color: "rgba(245,243,238,0.45)", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 2 },
  cardNombre:        { fontSize: 14, fontWeight: "500", color: "#F5F3EE" },
  agregarBtn:        { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, backgroundColor: "#fff", borderRadius: 16, padding: 16, marginTop: 8, borderWidth: 0.5, borderColor: "rgba(26,26,24,0.1)" },
  agregarText:       { fontSize: 14, fontWeight: "500", color: "#1A1A18" },
  modalOverlay:      { flex: 1, backgroundColor: "rgba(0,0,0,0.4)", justifyContent: "flex-end" },
modalCard:         { backgroundColor: "#FDFCFA", borderRadius: 24, padding: 24, paddingBottom: 16, marginTop: 60 },  modalTitle:        { fontSize: 18, fontWeight: "500", color: "#1A1A18", marginBottom: 20 },
  inputLabel:        { fontSize: 12, color: "#7A7972", marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.5 },
  input:             { backgroundColor: "#F5F3EE", borderRadius: 12, padding: 14, fontSize: 14, color: "#1A1A18", marginBottom: 16 },
  tipoRow:           { flexDirection: "row", gap: 10, marginBottom: 24 },
  tipoBtn:           { flex: 1, padding: 12, borderRadius: 12, backgroundColor: "#F5F3EE", alignItems: "center" },
  tipoBtnActive:     { backgroundColor: "#1A1A18" },
  tipoBtnText:       { fontSize: 14, color: "#7A7972", fontWeight: "500" },
  tipoBtnTextActive: { color: "#F5F3EE" },
  guardarBtn:        { backgroundColor: "#1A1A18", borderRadius: 16, padding: 16, alignItems: "center", marginBottom: 10 },
  guardarText:       { color: "#F5F3EE", fontSize: 14, fontWeight: "500" },
  cancelarBtn:       { padding: 12, alignItems: "center" },
  cancelarText:      { color: "#7A7972", fontSize: 14 },
});