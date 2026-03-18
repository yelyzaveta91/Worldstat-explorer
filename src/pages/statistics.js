//System
import React, { Component } from "react"
import { Link } from "gatsby"

//Components
import Table from "../components/Table"
import StatistikChart from "../components/StatistikChart"
import Header from "../components/Header"


//Styling
import "../styling/global.css"

export default class Statistics extends Component {
  constructor(props) {
    super(props)
    this.state = {
      countries: [],
      isLoading: false,
    }
  }

  // Fetch alle Länder
  fetchCountries = async () => {
    this.setState({ isLoading: true })

    const response = await fetch(
      "https://restcountries.com/v3.1/all?fields=name,population,area"
    )
    const data = await response.json()

    this.setState({ countries: data, isLoading: false })
  }

  componentDidMount() {
    this.fetchCountries()
  }

  render() {
    const { countries, isLoading } = this.state

    // Тop-10 
    const top10 = [...countries]
      .sort((a, b) => b.population - a.population)
      .slice(0, 10)

    return (
      <div>
        <Header pageTitle = "Statistik" darkMode={this.state.darkMode} toggleDarkMode={this.toggleDarkMode} />

        {isLoading ? (
          <p>Lade Länder...</p>
        ) : (
          <div>
          <Table countries={top10} />
          <StatistikChart countries={top10} />
          </div>
        )}
      </div>
    )
  }
}