import { useState } from "react";

type Props = {
  nome: string;
}

const Sobre = ({nome}: Props) => {
  const [contador, setContador] = useState(0);

  const handleSubtrairBtn = () => {
    if (contador > 0) {
      setContador(contador - 1);
    }
  };

  const handleSomarBtn = () => {
    if (contador < 10) {
      setContador(contador + 1);
    }
  };

  return (
    <div>
      <h1>Página Sobre ({contador})</h1>

      <p>Meu nome é {nome}</p>

      <ul>
        <li>
          <a href="/sobre/peterson">Peterson</a>
        </li>
        <li>
          <a href="/sobre/alice">Alice</a>
        </li>
        <li>
          <a href="/sobre/luke">Luke</a>
        </li>
      </ul>

      <button onClick={handleSubtrairBtn}>Diminuir</button>
      <button onClick={handleSomarBtn}>Aumentar</button>
    </div>
  );
};

export const getStaticProps = () => {
  return {
    props: {
      nome: process.env.Nome,
    },
  };
};

export default Sobre;
