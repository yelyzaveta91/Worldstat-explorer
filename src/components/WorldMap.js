import React from "react"
import { ComposableMap, Geographies, Geography } from "react-simple-maps"


// URL mit Datenkarte
const geoUrl =
  "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json"

export default function WorldMap({ onCountryClick }) {
  return (
    
    <div style={{ maxWidth: 800, margin: "0 auto" }}>
      
      <ComposableMap>
        <Geographies geography={geoUrl}>
          {({ geographies }) =>
            geographies.map((geo) => (
              <Geography
                key={geo.rsmKey}
                geography={geo}
                fill="#b3b3b7"
                stroke="#888888"
                style={{
                  hover: {
                    fill: "rgb(48, 125, 249)",
                    outline: "none",
                  },
                  pressed: {
                    fill: "rgb(48, 125, 249)",
                    outline: "none",
                  },
                }}
                //onCountryClick
                onClick={() => onCountryClick && onCountryClick(geo.properties.name)}
              />
            ))
          }
        </Geographies>
      </ComposableMap>
    </div>
  )
}