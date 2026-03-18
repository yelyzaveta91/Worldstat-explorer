import React, { Component } from "react"
import { Link } from "gatsby"

import WorldMap from "../components/WorldMap"
import CountryModal from "../components/CountryModal"
import Header from "../components/Header"

export default class MapPage extends Component {
  constructor(props) {
    super(props)
    this.state = {
      countries: [],
      modalCountry: null, 
    }
  }

  fetchCountries = async () => {
    const response = await fetch(
      "https://restcountries.com/v3.1/all?fields=name,flags,region,population,area"
    )
    const data = await response.json()
    this.setState({ countries: data })
  }

  componentDidMount() {
    this.fetchCountries()
  }

 
  openModal = (countryName) => {
    this.setState({ modalCountry: countryName })
  }

  
  closeModal = () => {
    this.setState({ modalCountry: null })
  }

  render() {
    return (
      <div>
        <Header pageTitle = "Weltkarte" darkMode={this.state.darkMode} toggleDarkMode={this.toggleDarkMode} />

        {/* Click auf die Karte */}
        <WorldMap onCountryClick={this.openModal} />

        {/* Modalfenster */}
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