type Props = {
  datos: string[];
};

export default function ListaPalabras({ datos }: Props) {
  return (
    <ul>
      {datos.map((p, i) => (
        <li key={i}>{p}</li>
      ))}
    </ul>
  );
}
