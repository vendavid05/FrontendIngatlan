import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function IngatlanReszletes() {
  const { state } = useLocation();
  const ingatlan = state?.ingatlan;
  const navigate = useNavigate();

  if (!ingatlan) {
    return (
      <div className="container mt-4">
        <p>Nincs kiválasztott ingatlan.</p>
        <button className="btn btn-success" onClick={() => navigate("/")}>
          Vissza
        </button>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <h2>{ingatlan.kategoria?.kategoria_nev ?? "Ingatlan részletei"}</h2>
      <p className="card-text">{ingatlan.leiras}</p>
      <p>Ár: {ingatlan.ar} Ft</p>
      <p>Tehermentes: {ingatlan.tehermentes ? "igen" : "nem"}</p>
      <button className="btn btn-success" onClick={() => navigate(-1)}>
        Vissza
      </button>
    </div>
  );
}