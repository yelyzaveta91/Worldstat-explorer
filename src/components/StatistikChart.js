// src/components/StatisticsChart.js
import React, { Component } from "react"
import { Bar } from "react-chartjs-2"
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js"

// Chart.js registrieren
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

export default class StatisticsChart extends Component {
  constructor(props) {
    super(props)
    this.state = {
      countries: [],    // Alle Länder
      isLoading: false,
      chartData: null,  // Daten für Chart.js
    }
  }

  // Länderdaten laden und Chart vorbereiten
  fetchCountries = async () => {
    this.setState({ isLoading: true })

    try {
      const response = await fetch(
        "https://restcountries.com/v3.1/all?fields=name,population,region"
      )
      const data = await response.json()

      // Sort Bevölkerung
      const top10 = [...data].sort((a, b) => b.population - a.population).slice(0, 10)

      // Farbe
      const continentColors = {
        Asia: "orange",
        Europe: "green",
        Africa: "red",
        Americas: "blue",
        Oceania: "purple",
        "": "grey", 
      }

      // Daten für Chart.js
      const chartData = {
        labels: top10.map((c) => c.name.common),
        datasets: [
          {
            label: "Bevölkerung",
            data: top10.map((c) => c.population),
            backgroundColor: top10.map((c) => continentColors[c.region] || "grey"),
          },
        ],
      }

      this.setState({ chartData, isLoading: false })
    } catch (err) {
      console.error("Fehler beim Laden der Länder:", err)
      this.setState({ isLoading: false })
    }
  }

  componentDidMount() {
    this.fetchCountries()
  }

  render() {
    const { isLoading, chartData } = this.state

    return (
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "20px", overflowX: "auto" }}>
        

        {isLoading && <p>Lade Länder...</p>}

        <div className = "chart-container">
            {chartData && (
          <Bar
            data={chartData}
            options={{
              plugins: {
                title: {
                  display: true,
                  text: "Top 10 Länder nach Bevölkerung",
                  font: { size: 20 },
                },
                tooltip: {
                  callbacks: {
                    label: function (context) {
                      return `${context.dataset.label}: ${context.raw.toLocaleString()}`
                    },
                  },
                },
                legend: {
                  display: false,
                },
              },
              responsive: true, // Desktop-fokussiert
              scales: {
                y: {
                  ticks: {
                    callback: function (value) {
                      return value.toLocaleString() // Tausender-Trennung
                    },
                  },
                },
              },
            }}
          />
        )}
        </div>
      </div>
    )
  }
}