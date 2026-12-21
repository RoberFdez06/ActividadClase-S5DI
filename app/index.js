import { View, Text, Pressable, FlatList, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import Pantalla from "../components/Pantalla";
import { useTareas } from "../components/TareasContext";
import MenuAcciones from "../components/ui/MenuAcciones";
import confirmar from "../components/ui/confirmar";
import Texto from "../components/ui/Texto";
import Insignia from "../components/ui/Insignia";

export default function Lista() {
  const router = useRouter();
  const { tareas, alternar, borrar } = useTareas();

  function pedirBorrado(t) {
    confirmar("¿Borrar «" + t.titulo + "»?", "No se puede deshacer.", "Borrar", () => borrar(t.id));
  }

  return (
    <Pantalla
      titulo="TaskFlow"
      derecha={
        <Pressable onPress={() => router.push("/ajustes")} accessibilityRole="button" accessibilityLabel="Ajustes">
          <Text style={styles.engranaje}>⚙</Text>
        </Pressable>
      }
    >
      <FlatList
        data={tareas}
        keyExtractor={(t) => String(t.id)}
        renderItem={({ item }) => (
          <View style={styles.fila}>
            <Pressable style={styles.casilla} onPress={() => alternar(item.id)} accessibilityRole="checkbox" accessibilityLabel={item.titulo} aria-checked={item.hecha}>
              <Text style={styles.casillaTexto}>{item.hecha ? "☑" : "☐"}</Text>
            </Pressable>

            <View style={styles.textos}>
              <Text style={[styles.titulo, item.hecha && styles.tachado]}>{item.titulo}</Text>
              <Texto style={styles.fecha}>{item.fecha}</Texto>
            </View>

            {item.urgente && <Insignia texto="Urgente" />}

            <MenuAcciones
              etiqueta={"Más acciones de " + item.titulo}
              opciones={[
                { texto: item.hecha ? "Marcar como pendiente" : "Marcar como hecha", alPulsar: () => alternar(item.id) },
                { texto: "Borrar", peligro: true, alPulsar: () => pedirBorrado(item) },
              ]}
              accessibilityRole="button" accessibilityLabel="Añadir tarea"
            />
          </View>
        )}
      />

      <Pressable style={styles.boton} onPress={() => router.push("/nueva")}>
        <Text style={styles.botonTexto}>+</Text>
      </Pressable>
    </Pantalla>
  );
}

const styles = StyleSheet.create({
  engranaje: { fontSize: 22, color: "#FFFFFF", width: 48, height: 48, textAlign: "center", lineHeight: 48 },
  fila: { flexDirection: "row", alignItems: "center", paddingVertical: 14, paddingHorizontal: 16, borderBottomWidth: 1, borderBottomColor: "#EEEEEE" },
  casilla: { width: 48, height: 48, alignItems: "center", justifyContent: "center" },
  casillaTexto: { fontSize: 20 },
  textos: { flex: 1, marginLeft: 12 },
  titulo: { fontSize: 18, color: "#000000" },
  tachado: { textDecorationLine: "line-through", color: "#000000" },
  fecha: { fontSize: 14, color: "#424242", marginTop: 2 },
  punto: { width: 12, height: 12, borderRadius: 6, marginHorizontal: 12 },
  boton: { position: "absolute", right: 20, bottom: 24, width: 56, height: 56, borderRadius: 28, backgroundColor: "#2E5597", alignItems: "center", justifyContent: "center" },
  botonTexto: { color: "#FFFFFF", fontSize: 32, lineHeight: 36 },
});
