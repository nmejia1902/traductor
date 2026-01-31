type Props = {
  texto: string;
  idioma: "es" | "en";
  cambiarIdioma: (lang: "es" | "en") => void;
};

export default function BotonIdioma({ texto, idioma, cambiarIdioma }: Props) {
  const clase =
    idioma === "es" ? "btn btn-primary me-2" : "btn btn-success me-2";

  return (
    <button className={clase} onClick={() => cambiarIdioma(idioma)}>
      {texto}
    </button>
  );
}
