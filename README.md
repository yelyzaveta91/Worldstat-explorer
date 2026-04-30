# WorldStat Explorer ist eine interaktive Webanwendung zur Darstellung und Analyse von Ländern weltweit.
Die Anwendung wurde mit React und Gatsby entwickelt und nutzt die REST Countries API zur Bereitstellung aktueller Länderdaten.

# Ziel des Projekts ist es, geografische und statistische Informationen übersichtlich und interaktiv darzustellen.

 ## Funktionen
 Suche nach Ländern in Echtzeit
 Filter nach Regionen (Europa, Asien, Afrika, Amerika, Ozeanien)
 Sortierung nach Bevölkerung, Fläche und Bevölkerungsdichte
 Interaktive Weltkarte mit Klick-Funktion
 Detailansicht eines Landes (Modal)
 Favoriten-System
 Dark Mode
 Infinite Scroll (automatisches Nachladen von Ländern)
 Statistikseite mit Diagramm (Chart.js)

## Verwendete Technologien
React (Class Components & Hooks)
Gatsby
JavaScript (ES6+)
CSS
Chart.js
react-simple-maps
REST Countries API

## API

Die Daten stammen von der REST Countries API:
https://restcountries.com

## Projektstruktur

src/
├── components/
│ ├── CountryCard
│ ├── CountryModal
│ ├── Header
│ ├── WorldMap
│ ├── Table
│ ├── StatistikChart
│
├── pages/
│ ├── index.js
│ ├── map.js
│ ├── statistics.js
│
├── styling/
│ ├── global.css

## Lernziele
Arbeiten mit REST APIs
React State und Props verstehen
Filter- und Sortierlogik implementieren
Interaktive UI-Komponenten bauen
Datenvisualisierung mit Chart.js
Multi-Page Struktur mit Gatsby

## Live Demo

https://monumental-vacherin-cfd93b.netlify.app/