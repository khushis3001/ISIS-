"use client"

import { Activity, ArrowDownRight, ArrowUpRight, Gauge, ShieldCheck } from "lucide-react"
import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  XAxis,
  YAxis,
} from "recharts"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

const readings = [
  { time: "09:00", D17: 48, D04: 43, I92: 40, KOL: 36, BLR: 32, HYD: 29, AMD: 34, GUW: 42 },
  { time: "10:00", D17: 55, D04: 49, I92: 44, KOL: 42, BLR: 37, HYD: 35, AMD: 41, GUW: 49 },
  { time: "11:00", D17: 63, D04: 57, I92: 51, KOL: 50, BLR: 43, HYD: 42, AMD: 49, GUW: 57 },
  { time: "12:00", D17: 78, D04: 66, I92: 59, KOL: 61, BLR: 51, HYD: 53, AMD: 62, GUW: 68 },
  { time: "13:00", D17: 94, D04: 81, I92: 68, KOL: 73, BLR: 62, HYD: 64, AMD: 74, GUW: 82 },
  { time: "14:00", D17: 94, D04: 81, I92: 68, KOL: 76, BLR: 65, HYD: 67, AMD: 78, GUW: 86 },
]

const chartConfig = {
  D17: { label: "D-17 · ITO", color: "var(--chart-1)" },
  D04: { label: "D-04 · Kurla", color: "var(--chart-2)" },
  I92: { label: "I-92 · Velachery, Chennai", color: "var(--chart-3)" },
  KOL: { label: "K-08 · Kolkata", color: "#8b75b7" },
  BLR: { label: "B-12 · Bengaluru", color: "#5a9b8c" },
  HYD: { label: "H-06 · Hyderabad", color: "#c17b54" },
  AMD: { label: "A-21 · Ahmedabad", color: "#6c8db4" },
  GUW: { label: "G-03 · Guwahati", color: "#a58c45" },
}

const priorityDrains = [
  { id: "D-17", area: "ITO underpass · Delhi", health: 22, fill: 94, status: "Likely blocked", tone: "red", change: "+18%" },
  { id: "D-04", area: "Kurla West · Mumbai", health: 48, fill: 81, status: "Needs inspection", tone: "orange", change: "+12%" },
  { id: "I-92", area: "Velachery · Chennai", health: 61, fill: 68, status: "Elevated flow", tone: "yellow", change: "+7%" },
  { id: "K-08", area: "Salt Lake · Kolkata", health: 55, fill: 76, status: "Rising level", tone: "yellow", change: "+9%" },
  { id: "B-12", area: "Hebbal · Bengaluru", health: 69, fill: 65, status: "Monitoring", tone: "yellow", change: "+5%" },
  { id: "H-06", area: "Hussain Sagar · Hyderabad", health: 72, fill: 67, status: "Monitoring", tone: "yellow", change: "+6%" },
  { id: "A-21", area: "Sabarmati · Ahmedabad", health: 58, fill: 78, status: "Needs inspection", tone: "orange", change: "+11%" },
  { id: "G-03", area: "Bharalumukh · Guwahati", health: 43, fill: 86, status: "High flow", tone: "orange", change: "+15%" },
]

export function DrainNetworkView({ scenarioApplied, blocked }: { scenarioApplied: boolean; blocked: boolean }) {
  const capacity = scenarioApplied && blocked ? 71 : 82

  return (
    <div className="drain-network-view">
      <section className="network-summary-grid" aria-label="Drain network summary">
        <article className="network-summary-card"><span className="network-summary-icon"><Gauge size={17} /></span><span>Operating capacity</span><strong>{capacity}%</strong><small>{scenarioApplied && blocked ? "Scenario: D-17 blockage applied" : "Across monitored catchments"}</small></article>
        <article className="network-summary-card"><span className="network-summary-icon alert"><Activity size={17} /></span><span>Priority surcharge nodes</span><strong>14</strong><small>3 require immediate inspection</small></article>
        <article className="network-summary-card"><span className="network-summary-icon trend"><ArrowDownRight size={17} /></span><span>Capacity trend</span><strong>−4%</strong><small>Compared with the previous hour</small></article>
      </section>

      <section className="panel network-chart-panel" aria-label="Drain fullness chart">
        <div className="panel-heading network-chart-heading"><div><div className="section-kicker">OBSERVED + FORECAST · LAST 6 HOURS</div><h2>Drain fullness by monitored node</h2><p>Estimated capacity used · surcharge threshold at 80%</p></div><span className="chart-live-badge"><i /> LIVE ESTIMATE</span></div>
        <ChartContainer config={chartConfig} className="drain-chart">
          <LineChart data={readings} margin={{ top: 10, right: 14, bottom: 2, left: -14 }} accessibilityLayer>
            <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="3 4" />
            <XAxis dataKey="time" tickLine={false} axisLine={false} tickMargin={9} />
            <YAxis domain={[0, 100]} ticks={[0, 20, 40, 60, 80, 100]} tickLine={false} axisLine={false} tickMargin={8} tickFormatter={(value: number) => `${value}%`} />
            <ReferenceLine y={80} stroke="var(--red)" strokeDasharray="5 4" />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Line dataKey="D17" type="monotone" stroke="var(--color-D17)" strokeWidth={2.5} dot={{ r: 3, fill: "var(--color-D17)" }} activeDot={{ r: 5 }} />
            <Line dataKey="D04" type="monotone" stroke="var(--color-D04)" strokeWidth={2.5} dot={{ r: 3, fill: "var(--color-D04)" }} activeDot={{ r: 5 }} />
            <Line dataKey="I92" type="monotone" stroke="var(--color-I92)" strokeWidth={2.5} dot={{ r: 3, fill: "var(--color-I92)" }} activeDot={{ r: 5 }} />
            <Line dataKey="KOL" type="monotone" stroke="#8b75b7" strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
            <Line dataKey="BLR" type="monotone" stroke="#5a9b8c" strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
            <Line dataKey="HYD" type="monotone" stroke="#c17b54" strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
            <Line dataKey="AMD" type="monotone" stroke="#6c8db4" strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
            <Line dataKey="GUW" type="monotone" stroke="#a58c45" strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
          </LineChart>
        </ChartContainer>
        <div className="drain-chart-legend"><span><i className="legend-d17" /> D-17 · ITO, Delhi</span><span><i className="legend-d04" /> D-04 · Kurla, Mumbai</span><span><i className="legend-i92" /> I-92 · Chennai</span><span><i style={{background:"#8b75b7"}}/> K-08 · Kolkata</span><span><i style={{background:"#5a9b8c"}}/> B-12 · Bengaluru</span><span><i style={{background:"#c17b54"}}/> H-06 · Hyderabad</span><span><i style={{background:"#6c8db4"}}/> A-21 · Ahmedabad</span><span><i style={{background:"#a58c45"}}/> G-03 · Guwahati</span><span className="legend-threshold"><i /> 80% surcharge threshold</span></div>
      </section>

      <section className="panel network-priority-panel">
        <div className="panel-heading compact-heading"><div><div className="section-kicker">FIELD RESPONSE QUEUE</div><h2>Priority drain inspections</h2></div><span className="network-queue-count">8 cities · 14 surcharging</span></div>
        <div className="network-priority-list">{priorityDrains.map((drain) => <article className="network-priority-row" key={drain.id}><span className={`drain-status ${drain.tone}`} /><div className="drain-info"><b>{drain.id} <span>{drain.status}</span></b><small>{drain.area}</small></div><div className="network-health"><span>HEALTH</span><b>{drain.health}%</b></div><div className="network-fill"><span className="network-fill-label">CAPACITY USED <b>{drain.fill}%</b></span><span className="drain-progress-track"><i className={drain.tone} style={{ width: `${drain.fill}%` }} /></span></div><span className="network-change"><ArrowUpRight size={13} /> {drain.change}</span></article>)}</div>
        <button className="clean-first network-clean-first"><span><ShieldCheck size={15} /> RECOMMENDED FIRST ACTION</span><b>Inspect D-17 <ArrowUpRight size={13} /></b></button>
      </section>
      <p className="network-disclaimer">Demonstration data · Drain levels and capacity estimates are simulated for this prototype.</p>
    </div>
  )
}
