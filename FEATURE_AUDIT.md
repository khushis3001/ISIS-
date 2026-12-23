# ISIS / JalDrishti prototype — feature audit and implementation notes

This audit compares the uploaded project archive with `JalDrishti_Flood_Nowcasting_Guide.pdf`.

## What was already present

- National dashboard layout, flood-risk cards and illustrative city markers.
- A 0–180 minute timeline control in 15-minute increments.
- Drain network summary, fullness chart and priority-drain list.
- What-if controls for rainfall, outfall tide and a blocked drain.
- A frontend IoT simulator panel with virtual sensor cards, pause/resume and event controls.
- Citizen flood report form with local attachment previews.

## What was missing or only illustrative in the uploaded archive

- No backend flood/hydraulic engine, DEM raster pipeline, directed NetworkX drain graph, Manning capacity calculation or surcharge simulation was included in the ZIP.
- The timeline and depth values were frontend demonstration calculations, not a connected 3-hour model output for each road segment.
- The previous route panel displayed a fixed example route; it was not a working India-wide routing service.
- The IoT panel was a frontend simulation. No MQTT broker, device publisher, backend subscriber, persistent sensor store or forecast re-run was included.
- The displayed confidence and sensor/network totals were demonstration values, not a calculated ensemble or live deployment telemetry.

## Changes made in this upgraded archive

1. Replaced the static SVG-style India map with a Leaflet map using OpenStreetMap tiles.
2. Added India-wide place search and driving-route calculation through Nominatim geocoding and the public OSRM demo routing endpoint. It can request routes between Indian places covered by OpenStreetMap; it does not attempt to draw every possible route at once.
3. Added the route planner to the Safe Routing tab and retained the national map view on the dashboard.
4. Expanded drain fullness chart series and priority monitoring rows to include Kolkata, Bengaluru, Hyderabad, Ahmedabad and Guwahati, alongside Delhi, Mumbai and Chennai.
5. Expanded the virtual sensor cards to include more monitored cities and made the model-versus-observed comparison respond to generated demo events.
6. Removed the top government/official-platform strip. The project remains presented as a hackathon prototype.
7. Removed the demo-mode warning line from the citizen report upload area.
8. Added whole-page translation selection using Google Translate for Hindi, Bengali, Marathi, Tamil, Telugu, Gujarati and Kannada.

## Important limitations to state during judging

- Sensor readings are simulated in the browser. This is not an MQTT-connected or hardware-connected IoT deployment.
- The model-versus-observed panel demonstrates the assimilation concept; it does not run a calibrated hydraulic forecast or update a backend drain twin.
- OpenStreetMap/OSRM provides a road route, not a verified flood-safe route. Flood-depth constraints and time-travel routing are not connected to the route engine.
- Map tiles, geocoding, road routing and translation require an internet connection and depend on public services' availability and usage policies.
- Flood values, alerts, risk levels, drain health and confidence figures remain illustrative demonstration data. They are not official warnings or validated predictions.
- The guide's full coupled engine, 10–20 member rainfall ensemble, street-segment flood probabilities, MQTT ingestion, blockage inference and backend APIs remain future backend work.

## Run

Use the same project run command and package manager as before (`pnpm install`, then `pnpm dev`). Leaflet itself is loaded from its public CDN at runtime, so the map requires internet access. The map uses OpenStreetMap tiles; route search uses Nominatim and OSRM public demo services.
