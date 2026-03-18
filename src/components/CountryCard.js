// src/components/CountryCard.js
import React from "react"

// Einfache Land-Karte für Übersicht (nur Name + Flagge)
export default function CountryCard({ name, flagURL, onClick }) {
  return (
    <div
      className="country-card"
      onClick={onClick} // Klick öffnet Modal
      style={{ cursor: "pointer" }}
    >
      <img alt={name} src={flagURL} width={50} />
      <h2>{name}</h2>
    </div>
  )
}