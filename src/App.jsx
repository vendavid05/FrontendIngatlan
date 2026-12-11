import React, { useEffect, useState } from "react";
import { api } from "./Api.jsx";
import Ingatlan from "./components/ingatlan.jsx";
import "./App.css";

export default function App() {
  const [kategoriak, setKategoriak] = useState([]);
  const [ingatlanok, setIngatlanok] = useState([]);
  const [kivalasztottKategoria, setKivalasztottKategoria] = useState("");

  useEffect(() => {
    api
      .get("/kategoriak")
      .then((res) => setKategoriak(res.data))
      .catch((err) => console.error("Kategóriák hiba:", err));

    api
      .get("/ingatlanok")
      .then((res) => setIngatlanok(res.data))
      .catch((err) => console.error("Ingatlanok hiba:", err));
  }, []);

  const szurtIngatlanok = kivalasztottKategoria
    ? ingatlanok.filter(
        (item) => String(item.kategoria_id) === String(kivalasztottKategoria)
      )
    : ingatlanok;

  return (
    <div className="oldal-kontener">
      <h2 className="cim">Válassz típust!</h2>

      <select
        className="kategoria-valaszto"
        value={kivalasztottKategoria}
        onChange={(e) => setKivalasztottKategoria(e.target.value)}
      >
        <option value="">Összes listázása</option>
        {kategoriak.map((kat) => (
          <option key={kat.id} value={kat.id}>
            {kat.kategoria_nev}
          </option>
        ))}
      </select>

      <div className="ingatlan-racs">
        {szurtIngatlanok.map((ingatlan) => (
          <Ingatlan key={ingatlan.id} ingatlan={ingatlan} />
        ))}
      </div>
    </div>
  );
}