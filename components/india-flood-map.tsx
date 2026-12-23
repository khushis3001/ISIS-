"use client"

import { useEffect, useRef, useState } from "react"
import { MapPin, Route, Search, LoaderCircle } from "lucide-react"

declare global { interface Window { L: any } }

const cityAlerts = [
  { name: "Delhi NCR", lat: 28.6139, lon: 77.2090, level: "Severe", color: "#d44c36" },
  { name: "Mumbai", lat: 19.0760, lon: 72.8777, level: "High", color: "#ef8f38" },
  { name: "Chennai", lat: 13.0827, lon: 80.2707, level: "Watch", color: "#d4a834" },
  { name: "Kolkata", lat: 22.5726, lon: 88.3639, level: "High", color: "#ef8f38" },
  { name: "Bengaluru", lat: 12.9716, lon: 77.5946, level: "Watch", color: "#d4a834" },
  { name: "Guwahati", lat: 26.1445, lon: 91.7362, level: "Watch", color: "#d4a834" },
  { name: "Hyderabad", lat: 17.3850, lon: 78.4867, level: "Moderate", color: "#54a7a0" },
  { name: "Ahmedabad", lat: 23.0225, lon: 72.5714, level: "Moderate", color: "#54a7a0" },
  { name: "Jaipur", lat: 26.9124, lon: 75.7873, level: "Watch", color: "#d4a834" },
  { name: "Lucknow", lat: 26.8467, lon: 80.9462, level: "Moderate", color: "#54a7a0" },
  { name: "Bhopal", lat: 23.2599, lon: 77.4126, level: "Moderate", color: "#54a7a0" },
  { name: "Patna", lat: 25.5941, lon: 85.1376, level: "Watch", color: "#d4a834" },
  { name: "Kochi", lat: 9.9312, lon: 76.2673, level: "Watch", color: "#d4a834" },
  { name: "Pune", lat: 18.5204, lon: 73.8567, level: "Moderate", color: "#54a7a0" },
]

let leafletPromise: Promise<void> | null = null
function loadLeaflet() {
  if (typeof window === "undefined") return Promise.resolve()
  if (window.L) return Promise.resolve()
  if (!leafletPromise) leafletPromise = new Promise((resolve, reject) => {
    if (!document.querySelector('link[data-leaflet-css]')) {
      const css = document.createElement("link"); css.rel = "stylesheet"; css.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"; css.dataset.leafletCss = "true"; document.head.appendChild(css)
    }
    const script = document.createElement("script"); script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"; script.onload = () => resolve(); script.onerror = () => reject(new Error("Leaflet could not be loaded")); document.head.appendChild(script)
  })
  return leafletPromise
}

async function geocodeIndia(place: string) {
  const response = await fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&countrycodes=in&limit=1&q=${encodeURIComponent(place)}`)
  if (!response.ok) throw new Error("Location search is temporarily unavailable")
  const data = await response.json()
  if (!data?.length) throw new Error(`Could not find “${place}” in India. Try a city, area or landmark.`)
  return { lat: Number(data[0].lat), lon: Number(data[0].lon), label: data[0].display_name }
}

export function IndiaFloodMap({ selectedLayer, minute }: { selectedLayer: string; minute: number }) {
  const mapElement = useRef<HTMLDivElement>(null)
  const mapRef = useRef<any>(null)
  const routeLayer = useRef<any>(null)
  const [from, setFrom] = useState("India Gate, New Delhi")
  const [to, setTo] = useState("AIIMS, New Delhi")
  const [routeInfo, setRouteInfo] = useState<{ distance: string; duration: string; from: string; to: string } | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")
  const [mapReady, setMapReady] = useState(false)

  useEffect(() => {
    let cancelled = false
    loadLeaflet().then(() => {
      if (cancelled || !mapElement.current || mapRef.current) return
      const L = window.L
      const map = L.map(mapElement.current, { scrollWheelZoom: true, preferCanvas: true }).setView([22.8, 82.5], 4.6)
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' }).addTo(map)
      L.rectangle([[6.5, 68], [35.8, 97.5]], { color: "#50877d", weight: 1, fill: false, dashArray: "5 6" }).addTo(map)
      cityAlerts.forEach((city) => {
        const marker = L.circleMarker([city.lat, city.lon], { radius: 7, color: "#fff", weight: 2, fillColor: city.color, fillOpacity: 1 }).addTo(map)
        marker.bindTooltip(`<b>${city.name}</b><br/>${city.level} · illustrative risk`, { direction: "top" })
        L.circle([city.lat, city.lon], { radius: minute > 90 ? 7000 : 4500, color: city.color, weight: 1, fillColor: city.color, fillOpacity: 0.12 }).addTo(map)
      })
      mapRef.current = map
      setMapReady(true)
      setTimeout(() => map.invalidateSize(), 150)
    }).catch(() => setError("Map tiles could not load. Check your internet connection."))
    return () => { cancelled = true; if (mapRef.current) { mapRef.current.remove(); mapRef.current = null } }
  }, [])

  useEffect(() => { if (mapRef.current) setTimeout(() => mapRef.current.invalidateSize(), 100) }, [selectedLayer])

  const findRoute = async () => {
    if (!from.trim() || !to.trim()) { setError("Enter both a starting point and destination."); return }
    setBusy(true); setError(""); setRouteInfo(null)
    try {
      const a = await geocodeIndia(from)
      await new Promise((resolve) => setTimeout(resolve, 1100))
      const b = await geocodeIndia(to)
      const response = await fetch(`https://router.project-osrm.org/route/v1/driving/${a.lon},${a.lat};${b.lon},${b.lat}?overview=full&geometries=geojson&steps=true`)
      if (!response.ok) throw new Error("India road routing service is unavailable right now.")
      const data = await response.json()
      if (data.code !== "Ok" || !data.routes?.length) throw new Error("No drivable route was found between these locations.")
      const route = data.routes[0]
      const L = window.L
      if (routeLayer.current) routeLayer.current.remove()
      const coords = route.geometry.coordinates.map((point: number[]) => [point[1], point[0]])
      routeLayer.current = L.layerGroup().addTo(mapRef.current)
      L.polyline(coords, { color: "#167c75", weight: 5, opacity: 0.9 }).addTo(routeLayer.current)
      L.marker([a.lat, a.lon]).bindTooltip("Origin").addTo(routeLayer.current)
      L.marker([b.lat, b.lon]).bindTooltip("Destination").addTo(routeLayer.current)
      mapRef.current.fitBounds(L.latLngBounds(coords).pad(0.12))
      setRouteInfo({ distance: `${(route.distance / 1000).toFixed(1)} km`, duration: `${Math.round(route.duration / 60)} min`, from: a.label.split(",").slice(0, 2).join(","), to: b.label.split(",").slice(0, 2).join(",") })
    } catch (e) { setError(e instanceof Error ? e.message : "Could not calculate route.") }
    finally { setBusy(false) }
  }

  return <div className="india-map-wrap">
    <div className="india-map-routebar">
      <div className="india-route-field"><MapPin size={14}/><input value={from} onChange={(e) => setFrom(e.target.value)} aria-label="Route origin" placeholder="From anywhere in India" /></div>
      <div className="india-route-field"><MapPin size={14}/><input value={to} onChange={(e) => setTo(e.target.value)} aria-label="Route destination" placeholder="To anywhere in India" /></div>
      <button className="india-route-button" onClick={findRoute} disabled={busy}><>{busy ? <LoaderCircle size={14} className="spin"/> : <Route size={14}/>} {busy ? "Finding route" : "Find India route"}</></button>
    </div>
    <div className="india-map" ref={mapElement} aria-label={`Leaflet map of India showing ${selectedLayer.toLowerCase()} markers and OpenStreetMap road routing`} />
    {error && <p className="india-map-error" role="status">{error}</p>}
    {routeInfo && <div className="india-route-summary"><b><Route size={14}/> Road route found</b><span>{routeInfo.distance}</span><span>{routeInfo.duration}</span><small>{routeInfo.from} → {routeInfo.to}</small></div>}
    <div className="map-scale"><span><i className="risk-dot severe"/>Severe</span><span><i className="risk-dot high"/>High</span><span><i className="risk-dot watch"/>Watch</span><span><i className="risk-dot normal"/>Normal</span><span className="map-osm-note">OpenStreetMap · {mapReady ? "Map ready" : "Loading map…"}</span></div>
    <p className="india-map-disclaimer">Road routing uses the OpenStreetMap road network through a public OSRM demo service. Flood markers are illustrative; route geometry is not yet adjusted by live street-depth predictions.</p>
  </div>
}
