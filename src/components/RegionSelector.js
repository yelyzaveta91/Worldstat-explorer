import React, { Component } from "react"

export default class RegionSelector extends Component {

  handleChange = (event) => {
    console.log("Region gewählt!")

    const value = event.target.value

    this.props.onChange(value)
  }

  render() {
    return (
      <select onChange={this.handleChange}>
        {this.props.children}
      </select>
    )
  }
}