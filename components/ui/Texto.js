import { Text, StyleSheet } from "react-native";
import { useAjustes } from "../AjustesContext";

// Igual que <Text>, pero la letra crece o se encoge con el ajuste «Tamaño de letra» de la app.
// Además sigue obedeciendo el tamaño de letra del móvil (no pongas allowFontScaling={false}).
// Úsalo así (cambia <Text> por <Texto> y deja el mismo style):
//   <Texto style={styles.titulo}>Comprar pan</Texto>
// El style debe llevar fontSize. Si no lo lleva, se usa 14.
export default function Texto({ style, ...resto }) {
  const { factor } = useAjustes();
  const plano = StyleSheet.flatten(style) || {};
  const base = plano.fontSize || 14;
  return (
    <Text
      {...resto}
      style={[plano, { fontSize: base * factor, lineHeight: plano.lineHeight ? plano.lineHeight * factor : undefined }]}
    />
  );
}
