//System
import React, { Component } from "react"
import { Link } from "gatsby"

//Component
import CountryCard from "../components/CountryCard"
import RegionSelector from "../components/RegionSelector"
import CountryModal from "../components/CountryModal"
import Header from "../components/Header"

//Styling
import "../styling/global.css"

class Index extends Component {
  constructor(props) {
    super(props)

    this.state = {
      searchTerm: "",
      selectedRegion: "",
      countries: [],
      displayedCountries: [],
      perPage: 20,   // wie viel Länder zeigen
      selectedCountry: null,
      modalCountry: null,
      isLoading: false,
      hasMore: true,          // gibt es andere Länder
      darkMode: false,        // Dark Mode
      sortBy: "",             // Sortierung: "", "population", "area", "density"
    }
  }

  fetchCountries = async () => {
    this.setState({ isLoading: true })

    const response = await fetch(
      "https://restcountries.com/v3.1/all?fields=name,flags,region,population,area"
    )

    const data = await response.json()

    // Alphabet
    data.sort((a, b) => a.name.common.localeCompare(b.name.common))

    // erste Länder
    const firstSlice = data.slice(0, this.state.perPage)

    this.setState({
      countries: data,
      displayedCountries: firstSlice,
      isLoading: false,
      hasMore: data.length > firstSlice.length
    })
  }

  componentDidMount() {
    this.fetchCountries()
    window.addEventListener("scroll", this.handleScroll)
  }

  componentWillUnmount() {
    window.removeEventListener("scroll", this.handleScroll)
  }

  onSearchHandle = (event) => {
    this.setState({ searchTerm: event.target.value })
  }

  onRegionHandle = (value) => {
    this.setState({ selectedRegion: value })
  }

  // Scroll handler
  handleScroll = () => {
    const { isLoading, hasMore } = this.state
    if (isLoading || !hasMore) return

    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 100) {
      this.loadMoreCountries()
    }
  }

  handleCountryClick = (countryName) => {
    const { countries } = this.state
    const country = countries.find(
      (c) => c.name.common === countryName
    )
    this.setState({ selectedCountry: country })
  }

  loadMoreCountries = () => {
    const { countries, displayedCountries, perPage } = this.state
    const nextCount = displayedCountries.length + perPage
    const nextSlice = countries.slice(0, nextCount)

    this.setState({
      displayedCountries: nextSlice,
      hasMore: nextCount < countries.length
    })
  }

  openModal = (countryName) => {
    this.setState({ modalCountry: countryName })
  }

  closeModal = () => {
    this.setState({ modalCountry: null })
  }

  // Dark Mode
  toggleDarkMode = () => {
    this.setState({ darkMode: !this.state.darkMode }, () => {
      document.body.classList.toggle("dark-mode", this.state.darkMode);
    });
  };

  // Sortierung des Lands
  handleSortChange = (event) => {
    this.setState({ sortBy: event.target.value })
  }

  render() {
    const { countries, searchTerm, isLoading, hasMore, selectedRegion, sortBy } = this.state
    const term = searchTerm.trim().toLowerCase()
    const region = selectedRegion.toLowerCase()

    // Filterung
    let filtered = countries.filter((country) =>
      country.name.common.toLowerCase().includes(term) &&
      (country.region || "").toLowerCase().includes(selectedRegion.toLowerCase())
    )

    // Sortierung anwenden
    if (sortBy === "population") {
      filtered.sort((a, b) => b.population - a.population)
    } else if (sortBy === "area") {
      filtered.sort((a, b) => b.area - a.area)
    } else if (sortBy === "density") {
      filtered.sort((a, b) => (b.population / b.area || 0) - (a.population / a.area || 0))
    }

    return (
      <div className="header-container">
        {/* Header */}
        <Header pageTitle = "Länder" darkMode={this.state.darkMode} toggleDarkMode={this.toggleDarkMode} />

        {/* Suchleiste */}
        <div className="filters">
          <input
            type="text"
            value={searchTerm}
            onChange={this.onSearchHandle}
            placeholder="Land suchen..."
          />

          {/* Filter & Sortierung */}

          <RegionSelector onChange={this.onRegionHandle}>
            <option value="">Alle Regionen</option>
            <option value="Europe">Europe</option>
            <option value="Asia">Asia</option>
            <option value="Africa">Africa</option>
            <option value="Americas">Americas</option>
            <option value="Oceania">Oceania</option>
          </RegionSelector>

          <select value={sortBy} onChange={this.handleSortChange}>
            <option value="population">Bevölkerung</option>
            <option value="area">Fläche</option>
            <option value="density">Dichte</option>
          </select>
          {/* Titel und Anzahl Länder */}
          <p>{filtered.length} Länder</p>
        </div>



        {/* Länder Grid */}
        <div className="country">
          {this.state.selectedCountry && (
            <CountryCard
              name={this.state.selectedCountry.name.common}
              flagURL={this.state.selectedCountry.flags.svg}
              population={this.state.selectedCountry.population}
              region={this.state.selectedCountry.region}
              area={this.state.selectedCountry.area}
            />
          )}
          <div className="country">
            {filtered.map((country) => (
              <CountryCard
                key={country.cca3}
                name={country.name.common}
                flagURL={country.flags.svg}
                population={country.population}
                region={country.region}
                area={country.area}
                onClick={() => this.openModal(country.name.common)}
              />
            ))}
          </div>
        </div>

        {isLoading && <p>Lade Länder...</p>}

        {/* Modal anzeigen wenn ein Land gewählt wurde */}
        {this.state.modalCountry && (
          <CountryModal
            countryName={this.state.modalCountry}
            onClose={this.closeModal}
          />
        )}
      </div>
    )
  }
}

export default Index