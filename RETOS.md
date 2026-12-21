# TaskFlow · Sesión 5 · Retos

Partís de TaskFlow ya reorganizado (menú ⋮, confirmaciones, selector de fecha). Hoy NO se cambia la estructura:
se cambia cómo se LEE. Los cinco retos salen de los problemas de la sesión 3 que dejamos para hoy.

Antes de empezar: `npm install` y `npx expo start`. Abrid la app en el móvil.

## Herramienta: la calculadora de contraste
Mide el contraste de dos colores. Primero el color del texto y luego el del fondo:

    npm run contraste -- "#AAAAAA" "#FFFFFF"

Escribe el resultado en la tabla «antes / después» de vuestro material. Regla: texto normal, 4,5:1 como mínimo.

## Piezas que os doy (solo hay que usarlas)
- `components/ui/Texto.js` → como `<Text>`, pero la letra cambia con el ajuste «Tamaño de letra».
- `components/ui/Insignia.js` → etiqueta con texto («Urgente»).
- `components/AjustesContext.js` → guarda el tamaño de letra. Ya está colocado en `app/_layout.js`.

## R1 · Contraste de los textos (D03, D04)
En `app/index.js` el título de la tarea es #AAAAAA y la fecha #BBBBBB sobre blanco.
1. Mide los dos con la calculadora y apúntalo en la tabla.
2. Elige colores nuevos que lleguen a 4,5:1 (o más). Mídelos antes de ponerlos.
3. Una tarea hecha va tachada: su color también tiene que cumplir.

## R2 · Letra que se puede agrandar (D04)
1. La fecha mide 11 px y tiene `allowFontScaling={false}`. Ponla en 14 px y quita esa propiedad.
2. Cambia `<Text>` por `<Texto>` en el título y en la fecha de la lista (`import Texto from "../components/ui/Texto"`).
3. En `app/ajustes.js` sustituye `const [tamano, setTamano] = useState(1);` por
   `const { tamano, setTamano } = useAjustes();` (importa `useAjustes` de `../components/AjustesContext`).
4. Prueba: en Ajustes elige «Grande» y vuelve a la lista. ¿Crece la letra?
5. Prueba del móvil: pon el tamaño de letra del sistema al máximo y mira si algo se corta.

## R3 · El color no puede ser el único aviso (D05)
La urgencia se ve solo como un punto rojo o verde. Quien no distingue los colores no se entera.
1. Quita el punto de `app/index.js`.
2. Pon `<Insignia texto="Urgente" />` solo en las tareas urgentes.
3. Comprobación: activa el filtro de escala de grises del móvil. ¿Se sigue viendo qué tarea es urgente?

## R4 · Zonas táctiles de 48 dp (D02, D08)
1. La casilla mide 24 × 24. Ponla en 48 × 48.
2. El engranaje de la cabecera no tiene tamaño: dale `width: 48, height: 48` y céntralo.
3. Si la fila queda muy alta, baja su `paddingVertical`.

## R5 · Que lo entienda un lector de pantalla (D01, D08, D09, D14)
Activad TalkBack (Android) o VoiceOver (iPhone) y recorred la lista antes de arreglar nada. Anotad qué dice de cada cosa.
Después añadid:
- Casilla de cada tarea: `accessibilityRole="checkbox"`, `accessibilityLabel={item.titulo}` y
  `aria-checked={item.hecha}` (así el lector dice si está marcada o no).
- Engranaje: `accessibilityRole="button"` y `accessibilityLabel="Ajustes"`.
- Botón «+»: `accessibilityRole="button"` y `accessibilityLabel="Añadir tarea"`.
- Los dos `Switch` (Urgente y Notificaciones): `accessibilityLabel` con el mismo texto que tienen al lado.
Volved a recorrer la app con el lector. Ahora debe decir qué es cada cosa y en qué estado está.

## Extra A · Tres pruebas
Haced las tres pruebas con la app ya arreglada y anotad un problema nuevo de cada una:
escala de grises, letra al máximo y lector de pantalla.

## Lo que NO se toca hoy
El mensaje «Error 400: formato inválido» y la pantalla vacía son de la sesión 6.
