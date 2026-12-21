import { useState } from "react";
import { View, Text, TextInput, Switch, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { useTareas } from "../components/TareasContext";
import Pantalla from "../components/Pantalla";
import Boton from "../components/ui/Boton";
import SelectorFecha, { hoy } from "../components/ui/SelectorFecha";

export default function Nueva() {
  const router = useRouter();
  const { añadir } = useTareas();
  const [titulo, setTitulo] = useState("");
  const [fecha, setFecha] = useState(hoy());
  const [urgente, setUrgente] = useState(false);
  const [error, setError] = useState(false);

  function guardar() {
    if (titulo.trim() === "") {
      setError(true);
      return;
    }
    añadir(titulo.trim(), fecha, urgente);
    router.back();
  }

  return (
    <Pantalla titulo="Nueva tarea">
      <View style={styles.pantalla}>
        <View style={styles.formulario}>
          <View style={styles.grupo}>
            <Text style={styles.etiqueta}>Título</Text>
            <TextInput style={styles.campo} value={titulo} onChangeText={setTitulo} />
          </View>

          <View style={styles.grupo}>
            <Text style={styles.etiqueta}>Fecha</Text>
            <SelectorFecha valor={fecha} alCambiar={setFecha} />
          </View>

          <View style={styles.filaSwitch}>
            <Text style={styles.texto}>Urgente</Text>
            <Switch value={urgente} onValueChange={setUrgente} accessibilityLabel="Urgente"/>
          </View>

          {error && <Text style={styles.error}>Error 400: formato inválido</Text>}
        </View>

        <View style={styles.botones}>
          <Boton titulo="Cancelar" variante="secundario" style={styles.boton} onPress={() => router.back()} />
          <Boton titulo="Guardar" style={styles.boton} onPress={guardar} />
        </View>
      </View>
    </Pantalla>
  );
}

const styles = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: "#FFFFFF", padding: 20, justifyContent: "space-between" },
  formulario: { gap: 24 },
  grupo: { gap: 8 },
  etiqueta: { fontSize: 16, fontWeight: "bold", color: "#222222" },
  campo: { borderWidth: 1, borderColor: "#767676", borderRadius: 8, fontSize: 18, paddingHorizontal: 12, paddingVertical: 12, color: "#222222" },
  filaSwitch: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  texto: { fontSize: 18, color: "#222222" },
  error: { fontSize: 12, color: "#E57373" },
  botones: { flexDirection: "row", gap: 12 },
  boton: { flex: 1 },
});
