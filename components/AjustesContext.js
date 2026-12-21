import { createContext, useContext, useState } from "react";

// Guarda el ajuste «Tamaño de letra» de la app y lo comparte con todas las pantallas.
//   const { tamano, setTamano, factor } = useAjustes();
// tamano: 0 (Pequeña), 1 (Mediana) o 2 (Grande). factor: cuánto se multiplica la letra.
// «Pequeña» multiplica por 1: nunca baja del tamaño base, que ya es de 14 o más.
const FACTORES = [1, 1.15, 1.3];

const AjustesContext = createContext({ tamano: 1, setTamano: () => {}, factor: 1.15 });

export function AjustesProvider({ children }) {
  const [tamano, setTamano] = useState(1);
  return (
    <AjustesContext.Provider value={{ tamano, setTamano, factor: FACTORES[tamano] }}>
      {children}
    </AjustesContext.Provider>
  );
}

export function useAjustes() {
  return useContext(AjustesContext);
}
