import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import { Modal, ScrollView, StyleSheet, Switch, Text, TextInput, TouchableOpacity, View } from "react-native";

type ModalTipo = "datos" | "notificaciones" | "seguridad" | "ayuda" | null;

export default function PerfilScreen() {
  const [modalActivo, setModalActivo] = useState<ModalTipo>(null);
  const [nombre, setNombre] = useState("Andrea Ruiz");
  const [email, setEmail] = useState("andrea.ruiz@correo.mx");
  const [nombreTemp, setNombreTemp] = useState("");
  const [emailTemp, setEmailTemp] = useState("");
  const [notifGastos, setNotifGastos] = useState(true);
  const [notifPagos, setNotifPagos] = useState(false);
  const [notifResumen, setNotifResumen] = useState(true);
  const [pin, setPin] = useState("");
  const [faceId, setFaceId] = useState(true);

  function abrirDatos() {
    setNombreTemp(nombre);
    setEmailTemp(email);
    setModalActivo("datos");
  }

  function guardarDatos() {
    if (nombreTemp) setNombre(nombreTemp);
    if (emailTemp) setEmail(emailTemp);
    setModalActivo(null);
  }

  const menu = [
    { id: "datos",          icon: "person-outline",        label: "Datos personales", onPress: abrirDatos },
    { id: "notificaciones", icon: "notifications-outline", label: "Notificaciones",   onPress: () => setModalActivo("notificaciones") },
    { id: "seguridad",      icon: "lock-closed-outline",   label: "Seguridad",        onPress: () => setModalActivo("seguridad") },
    { id: "tarjetas",       icon: "card-outline",          label: "Mis tarjetas",     onPress: () => router.push("/(tabs)/tarjetas") },
    { id: "exportar",       icon: "document-outline",      label: "Exportar datos",   onPress: () => {} },
    { id: "ayuda",          icon: "help-circle-outline",   label: "Ayuda",            onPress: () => setModalActivo("ayuda") },
  ];

  return (
    <ScrollView style={s.screen} contentContainerStyle={s.content}>

      <View style={s.profileHeader}>
        <View style={s.avatar}>
          <Ionicons name="person-circle" size={80} color="#7A7972" />
        </View>
        <Text style={s.name}>{nombre}</Text>
        <Text style={s.email}>{email}</Text>
      </View>

      {menu.map((item) => (
        <TouchableOpacity key={item.id} style={s.menuItem} onPress={item.onPress}>
          <View style={s.menuIcon}>
            <Ionicons name={item.icon as any} size={18} color="#1A1A18" />
          </View>
          <Text style={s.menuLabel}>{item.label}</Text>
          <Ionicons name="chevron-forward" size={16} color="#7A7972" />
        </TouchableOpacity>
      ))}

      <TouchableOpacity style={s.logoutBtn}>
        <Ionicons name="log-out-outline" size={18} color="#A32D2D" />
        <Text style={s.logoutText}>Cerrar sesión</Text>
      </TouchableOpacity>

      {/* Modal datos personales */}
      <Modal visible={modalActivo === "datos"} animationType="slide" transparent>
        <View style={s.modalOverlay}>
          <View style={s.modalCard}>
            <Text style={s.modalTitle}>Datos personales</Text>
            <Text style={s.inputLabel}>Nombre</Text>
            <TextInput style={s.input} value={nombreTemp} onChangeText={setNombreTemp} placeholderTextColor="#7A7972" />
            <Text style={s.inputLabel}>Correo</Text>
            <TextInput style={s.input} value={emailTemp} onChangeText={setEmailTemp} keyboardType="email-address" placeholderTextColor="#7A7972" />
            <TouchableOpacity style={s.guardarBtn} onPress={guardarDatos}>
              <Text style={s.guardarText}>Guardar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={s.cancelarBtn} onPress={() => setModalActivo(null)}>
              <Text style={s.cancelarText}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Modal notificaciones */}
      <Modal visible={modalActivo === "notificaciones"} animationType="slide" transparent>
        <View style={s.modalOverlay}>
          <View style={s.modalCard}>
            <Text style={s.modalTitle}>Notificaciones</Text>
            <View style={s.switchRow}>
              <Text style={s.switchLabel}>Alertas de gastos</Text>
              <Switch value={notifGastos} onValueChange={setNotifGastos} trackColor={{ true: "#1A1A18" }} />
            </View>
            <View style={s.switchRow}>
              <Text style={s.switchLabel}>Recordatorios de pago</Text>
              <Switch value={notifPagos} onValueChange={setNotifPagos} trackColor={{ true: "#1A1A18" }} />
            </View>
            <View style={s.switchRow}>
              <Text style={s.switchLabel}>Resumen semanal</Text>
              <Switch value={notifResumen} onValueChange={setNotifResumen} trackColor={{ true: "#1A1A18" }} />
            </View>
            <TouchableOpacity style={s.guardarBtn} onPress={() => setModalActivo(null)}>
              <Text style={s.guardarText}>Listo</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Modal seguridad */}
      <Modal visible={modalActivo === "seguridad"} animationType="slide" transparent>
        <View style={s.modalOverlay}>
          <View style={s.modalCard}>
            <Text style={s.modalTitle}>Seguridad</Text>
            <View style={s.switchRow}>
              <Text style={s.switchLabel}>Face ID</Text>
              <Switch value={faceId} onValueChange={setFaceId} trackColor={{ true: "#1A1A18" }} />
            </View>
            <Text style={s.inputLabel}>Cambiar PIN</Text>
            <TextInput
              style={s.input}
              placeholder="Nuevo PIN de 4 dígitos"
              value={pin}
              onChangeText={setPin}
              keyboardType="number-pad"
              maxLength={4}
              secureTextEntry
              placeholderTextColor="#7A7972"
            />
            <TouchableOpacity style={s.guardarBtn} onPress={() => setModalActivo(null)}>
              <Text style={s.guardarText}>Guardar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={s.cancelarBtn} onPress={() => setModalActivo(null)}>
              <Text style={s.cancelarText}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Modal ayuda */}
      <Modal visible={modalActivo === "ayuda"} animationType="slide" transparent>
        <View style={s.modalOverlay}>
          <View style={s.modalCard}>
            <Text style={s.modalTitle}>Ayuda</Text>
            {[
              { q: "¿Cómo registro un movimiento?", a: "Ve a la pantalla de inicio y presiona el botón Registrar movimiento." },
              { q: "¿Cómo agrego una tarjeta?", a: "Ve a la pantalla de Tarjetas y presiona el botón + en la esquina superior derecha." },
              { q: "¿Puedo exportar mis datos?", a: "Próximamente podrás exportar tus movimientos en formato Excel o PDF." },
            ].map((item, i) => (
              <View key={i} style={s.faqItem}>
                <Text style={s.faqQ}>{item.q}</Text>
                <Text style={s.faqA}>{item.a}</Text>
              </View>
            ))}
            <TouchableOpacity style={s.guardarBtn} onPress={() => setModalActivo(null)}>
              <Text style={s.guardarText}>Cerrar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

    </ScrollView>
  );
}

const s = StyleSheet.create({
  screen:        { flex: 1, backgroundColor: "#F5F3EE" },
  content:       { padding: 20, paddingTop: 60 },
  profileHeader: { alignItems: "center", marginBottom: 32 },
  avatar:        { marginBottom: 12 },
  name:          { fontSize: 22, fontWeight: "500", color: "#1A1A18" },
  email:         { fontSize: 13, color: "#7A7972", marginTop: 4 },
  menuItem:      { flexDirection: "row", alignItems: "center", backgroundColor: "#fff", borderRadius: 12, padding: 14, marginBottom: 6, borderWidth: 0.5, borderColor: "rgba(26,26,24,0.1)" },
  menuIcon:      { width: 32, height: 32, borderRadius: 8, backgroundColor: "#F5F3EE", alignItems: "center", justifyContent: "center", marginRight: 12 },
  menuLabel:     { flex: 1, fontSize: 13, fontWeight: "500", color: "#1A1A18" },
  logoutBtn:     { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, backgroundColor: "#fff", borderRadius: 16, padding: 16, marginTop: 8, borderWidth: 0.5, borderColor: "rgba(26,26,24,0.1)" },
  logoutText:    { fontSize: 14, fontWeight: "500", color: "#A32D2D" },
  modalOverlay:  { flex: 1, backgroundColor: "rgba(0,0,0,0.4)", justifyContent: "flex-end" },
  modalCard:     { backgroundColor: "#FDFCFA", borderRadius: 24, padding: 24, paddingBottom: 40 },
  modalTitle:    { fontSize: 18, fontWeight: "500", color: "#1A1A18", marginBottom: 20 },
  inputLabel:    { fontSize: 12, color: "#7A7972", marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.5 },
  input:         { backgroundColor: "#F5F3EE", borderRadius: 12, padding: 14, fontSize: 14, color: "#1A1A18", marginBottom: 16 },
  guardarBtn:    { backgroundColor: "#1A1A18", borderRadius: 16, padding: 16, alignItems: "center", marginBottom: 10 },
  guardarText:   { color: "#F5F3EE", fontSize: 14, fontWeight: "500" },
  cancelarBtn:   { padding: 12, alignItems: "center" },
  cancelarText:  { color: "#7A7972", fontSize: 14 },
  switchRow:     { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingVertical: 14, borderBottomWidth: 0.5, borderBottomColor: "rgba(26,26,24,0.1)", marginBottom: 4 },
  switchLabel:   { fontSize: 14, color: "#1A1A18" },
  faqItem:       { marginBottom: 16 },
  faqQ:          { fontSize: 13, fontWeight: "500", color: "#1A1A18", marginBottom: 4 },
  faqA:          { fontSize: 13, color: "#7A7972", lineHeight: 18 },
});