// Calculadora de contraste WCAG. Uso:  node scripts/contraste.js "#767676" "#FFFFFF"
// Escribe 3 o 6 cifras hexadecimales. El primer color es el del texto; el segundo, el del fondo.
function aLineal(c) {
  c = c / 255;
  return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}
function luminancia(hex) {
  let h = hex.replace("#", "");
  if (h.length === 3) h = h.split("").map((x) => x + x).join("");
  const r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
  return 0.2126 * aLineal(r) + 0.7152 * aLineal(g) + 0.0722 * aLineal(b);
}
function contraste(a, b) {
  const la = luminancia(a), lb = luminancia(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}
module.exports = { contraste };
if (require.main === module) {
  const [a, b] = process.argv.slice(2);
  if (!a || !b) { console.log('Uso: node scripts/contraste.js "#767676" "#FFFFFF"'); process.exit(1); }
  const r = contraste(a, b);
  const t = r.toFixed(2).replace(".", ",");
  console.log(a + " sobre " + b + ": " + t + ":1");
  console.log(r >= 4.5 ? "  Texto normal (14-18 px): CUMPLE (pide 4,5:1)" : "  Texto normal (14-18 px): NO CUMPLE (pide 4,5:1)");
  console.log(r >= 3 ? "  Texto grande (24 px o 19 px en negrita) e iconos: CUMPLE (pide 3:1)" : "  Texto grande e iconos: NO CUMPLE (pide 3:1)");
}
