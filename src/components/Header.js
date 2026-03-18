import React, { Component } from "react"           // React + Component importieren
import { Link } from "gatsby"                      // Link für Navigation
import "../styling/global.css"                            // Header Styling



export default class Header extends Component {
    render() {
        const { pageTitle, darkMode, toggleDarkMode } = this.props

        return (
            <header className="app-header">
                {/* Titel der App */}
                <h1>{pageTitle}</h1>

                {/* Navigation */}
                <nav className="navbar">
                    <Link to="/">Home</Link>
                    <Link to="/statistics">Statistik</Link>
                    <Link to="/map">Weltkarte</Link>
                </nav>

                {/* Dark Mode Button */}
                <button className="darkmode-button" onClick={toggleDarkMode}>
                    {darkMode ? "🌞" : "🌛"}
                </button>

                {/* Optional: Mini-Map im Header */}
                {/* 
        <ComposableMap>
          <ZoomableGroup>
            <Geographies geography={geoUrl}>
              {({ geographies }) =>
                geographies.map(geo => (
                  <Geography key={geo.rsmKey} geography={geo} />
                ))
              }
            </Geographies>
          </ZoomableGroup>
        </ComposableMap> 
        */}
            </header>
        )
    }
}