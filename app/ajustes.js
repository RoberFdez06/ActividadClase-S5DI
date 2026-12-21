import { useState } from "react";
import { View, Text, Switch, StyleSheet } from "react-native";
import { useTareas } from "../components/TareasContext";
import Pantalla from "../components/Pantalla";
import Boton from "../components/ui/Boton";
import Segmentado from "../components/ui/Segmentado";
import confirmar from "../components/ui/confirmar";
import { useAjustes } from "../components/AjustesContext";


export default function Ajustes() {
  const { borrarTodas } = useTareas();
  const [notificaciones, setNotificaciones] = useState(true);
  const { tamano, setTamano } = useAjustes();

  function pedirBorrado() {
    confirmar("¿Borrar todas las tareas?", "Se perderán todas y no se puede deshacer.", "Borrar todas", borrarTodas);
  }

  return (
    <Pantalla titulo="Ajustes">
      <View style={styles.pantalla}>
        <View style={styles.fila}>
          <Text style={styles.texto}>Notificaciones</Text>
          <Switch value={notificaciones} onValueChange={setNotificaciones} accessibilityLabel="Notificaciones"/>
        </View>

        <View style={styles.grupo}>
          <Text style={styles.texto}>Tamaño de letra</Text>
          <Segmentado
            etiqueta="Tamaño de letra"
            opciones={[{ valor: 0, texto: "Pequeña" }, { valor: 1, texto: "Mediana" }, { valor: 2, texto: "Grande" }]}
            valor={tamano}
            alCambiar={setTamano}
          />
        </View>

        <View style={styles.zonaPeligro}>
          <Text style={styles.tituloPeligro}>Zona de peligro</Text>
          <Boton titulo="Borrar todas las tareas" variante="peligro" onPress={pedirBorrado} />
        </View>
      </View>
    </Pantalla>
  );
}

const styles = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: "#FFFFFF", padding: 20 },
  fila: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: "#EEEEEE" },
  grupo: { gap: 12, paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: "#EEEEEE" },
  texto: { fontSize: 18, color: "#222222" },
  zonaPeligro: { marginTop: "auto", gap: 12, paddingTop: 16, borderTopWidth: 1, borderTopColor: "#EEEEEE" },
  tituloPeligro: { fontSize: 14, fontWeight: "bold", color: "#B71C1C" },
});
