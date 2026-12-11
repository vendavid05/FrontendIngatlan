import React from "react";
import { useNavigate } from "react-router-dom";

const kepek = import.meta.glob("../assets/*.{jpg,jpeg,png,webp}", {
  eager: true,
  import: "default",
});

function getKepSrc(kepUrl) {
  if (!kepUrl) return null;
  if (kepUrl.startsWith("http")) return kepUrl;

  const fajlNev = kepUrl.split("/").pop();
  return kepek[`../assets/${fajlNev}`] || null;
}

export default function Ingatlan({ ingatlan }) {
  const navigate = useNavigate();
  const kepSrc = getKepSrc(ingatlan.kepUrl);

  return (
    <div className="card h-100">
      {kepSrc && (
        <img
          src={kepSrc}
          className="card-img-top"
          alt={ingatlan.leiras}
          style={{ height: "180px", objectFit: "cover" }}
        />
      )}
      <div className="card-body">
        <h5 className="card-title">
          {ingatlan.kategoria?.kategoria_nev ?? "Kategória nélkül"}
        </h5>
        <p className="card-text">{ingatlan.leiras}</p>
        <p className="card-text">
          <strong>Ár:</strong> {ingatlan.ar} Ft
        </p>
        <p className="card-text">
          <strong>Tehermentes:</strong> {ingatlan.tehermentes ? "igen" : "nem"}
        </p>
        <button
          className="btn btn-primary"
          onClick={() => {
            navigate(`/ingatlan/${ingatlan.id}`, { state: { ingatlan } });
          }}
        >
          Megnézem
        </button>
      </div>
    </div>
  );
}