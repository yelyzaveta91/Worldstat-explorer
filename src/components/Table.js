import React, { Component } from "react"

export default class Table extends Component {
  render() {
    const { countries } = this.props

    return (
      <table>
        <thead>
          <tr>
            <th>Land</th>
            <th>Bevölkerung</th>
            <th>Fläche (km²)</th>
            <th>Dichte (Einwohner/km²)</th>
          </tr>
        </thead>
        <tbody>
          {countries.map((country) => {
            const dichte = country.area
              ? (country.population / country.area).toFixed(1)
              : "?"
            return (
              <tr key={country.name.common}>
                <td>{country.name.common}</td>
                <td>{country.population.toLocaleString()}</td>
                <td>{country.area ? country.area.toLocaleString() : "?"}</td>
                <td>{dichte !== "?" ? `${dichte} Einwohner/km²` : "?"}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    )
  }
}