import { View, Text, StyleSheet } from "react-native";

// Etiqueta pequeña con texto, para avisar de un estado sin depender solo del color.
//   <Insignia texto="Urgente" />
// Texto #B71C1C sobre fondo #FDECEA: contraste 5,74:1 (se pide 4,5:1).
export default function Insignia({ texto }) {
  return (
    <View style={styles.caja}>
      <Text style={styles.texto}>{texto}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  caja: { backgroundColor: "#FDECEA", borderWidth: 1, borderColor: "#B71C1C", borderRadius: 6, paddingHorizontal: 8, paddingVertical: 2, alignSelf: "flex-start" },
  texto: { fontSize: 14, fontWeight: "bold", color: "#B71C1C" },
});
