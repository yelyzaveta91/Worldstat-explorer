import React, { Component } from "react"
import "../styling/global.css"

export default class CountryModal extends Component {
  constructor(props) {
    super(props)
    this.state = {
      country: null,
      isLoading: false,
      favorite: false,
    }
  }

  // Länderdaten laden
  fetchCountry = async (name) => {
    this.setState({ isLoading: true })
    try {
      const response = await fetch(
        `https://restcountries.com/v3.1/name/${name}?fullText=true`
      )
      const data = await response.json()
      this.setState({ country: data[0], isLoading: false })
    } catch (err) {
      console.error("Fehler beim Laden der Länderdaten:", err)
      this.setState({ isLoading: false })
    }
  }

  componentDidMount() {
    if (this.props.countryName) this.fetchCountry(this.props.countryName)
    document.addEventListener("keydown", this.handleKeyDown)
  }

  componentDidUpdate(prevProps) {
    if (prevProps.countryName !== this.props.countryName) {
      this.fetchCountry(this.props.countryName)
    }
  }

  componentWillUnmount() {
    document.removeEventListener("keydown", this.handleKeyDown)
  }

  handleKeyDown = (e) => {
    if (e.key === "Escape") this.props.onClose()
  }

  handleOverlayClick = (e) => {
    if (e.target.className === "modal-overlay") this.props.onClose()
  }

  toggleFavorite = () => {
    this.setState({ favorite: !this.state.favorite })
  }

  render() {
    const { country, isLoading, favorite } = this.state
    if (!this.props.countryName) return null

    // Berechnung Dichte
    const dichte =
      country && country.population && country.area
        ? (country.population / country.area).toFixed(1)
        : null

    // Farbe nach Dichte
    const dichteColor =
      dichte === null
        ? "grey"
        : dichte < 100
        ? "green"
        : dichte <= 500
        ? "orange"
        : "red"

    return (
      <div className="modal-overlay" onClick={this.handleOverlayClick}>
        <div className="modal-content">
          {/* Schließen-Button */}
          <button className="close-button" onClick={this.props.onClose}>
            ✖
          </button>

          {isLoading ? (
            <p>Lade Länderinformationen...</p>
          ) : country ? (
            <div className="modal-body">
              <img
                src={country.flags.svg}
                alt={country.name.common}
                className="modal-flag"
              />
              <h2>{country.name.common}</h2>
              <p>Region: {country.region}</p>
              <p>Bevölkerung: {country.population.toLocaleString()}</p>
              <p>Fläche: {country.area?.toLocaleString() || "?"} km²</p>

              {/* Dichte mit Hintergrundfarbe */}
              <p>
                Dichte:{" "}
                {dichte ? (
                  <span
                    className="density-badge"
                    style={{ backgroundColor: dichteColor }}
                  >
                    {dichte} Einwohner/km²
                  </span>
                ) : (
                  "?"
                )}
              </p>

              <p>Hauptstadt: {country.capital?.[0] || "?"}</p>

              {/* Währung mit Symbol und Code */}
              <p>
                Währung:{" "}
                {country.currencies
                  ? Object.entries(country.currencies).map(
                      ([code, info]) => `${info.symbol || ""} (${code})`
                    ).join(", ")
                  : "?"}
              </p>

              {/* Sprachen */}
              <p>
                Sprachen:{" "}
                {country.languages
                  ? Object.values(country.languages).join(", ")
                  : "?"}
              </p>

              {/* Favorit-Button */}
              <button
                onClick={this.toggleFavorite}
                className={`favorite-button ${favorite ? "active" : ""}`}
              >
                ⭐ Favorite
              </button>
            </div>
          ) : (
            <p>Keine Daten verfügbar</p>
          )}
        </div>
      </div>
    )
  }
}