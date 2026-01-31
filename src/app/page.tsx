"use client";

import { useEffect, useState } from "react";
import BotonIdioma from "./componentes/botonidioma";
import ListaPalabras from "./componentes/listapalabras";
import { Palabra } from "./modelos/palabras";

type Idioma = "es" | "en";

export default function Page() {
  const [idioma, setIdioma] = useState<Idioma>("es");
  const [lista, setLista] = useState<string[]>([]);

  const palabras: Palabra[] = [
    { es: "Casa", en: "House" },
    { es: "Perro", en: "Dog" },
    { es: "Comida", en: "Food" },
    { es: "Escuela", en: "School" },
    { es: "Libro", en: "Book" },
    { es: "Mesa", en: "Table" },
    { es: "Silla", en: "Chair" },
    { es: "Agua", en: "Water" },
    { es: "Sol", en: "Sun" },
    { es: "Luna", en: "Moon" }
  ];

  useEffect(() => {
    const nuevas = palabras.map(p => p[idioma]);
    setLista(nuevas);
  }, [idioma]);

  return (
  <main className="container mt-4">
    <h3 className="mb-3">Traductor</h3>

    <div className="mb-3">
      <BotonIdioma texto="Español" idioma="es" cambiarIdioma={setIdioma} />
      <BotonIdioma texto="Inglés" idioma="en" cambiarIdioma={setIdioma} />
    </div>

    <ListaPalabras datos={lista} />
  </main>
);
}
