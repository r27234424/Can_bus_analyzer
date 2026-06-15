import { TrendingUpDown } from "lucide-react";
import { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

export default function SignalTrendCharts() {
  const [selectedSignal, setSelectedSignal] = useState("VehicleSpeed");

  const chartData = [
    {
      Timestamp: 0.01,
      VehicleSpeed: 36.2,
      EngineRPM: 770,
      BatteryVoltage: 12.5,
      BrakePressure: 4200,
    },
    {
      Timestamp: 0.02,
      VehicleSpeed: 38.1,
      EngineRPM: 810,
      BatteryVoltage: 12.4,
      BrakePressure: 4500,
    },
    {
      Timestamp: 0.03,
      VehicleSpeed: 34.5,
      EngineRPM: 750,
      BatteryVoltage: 12.3,
      BrakePressure: 4300,
    },
    {
      Timestamp: 0.04,
      VehicleSpeed: 42.7,
      EngineRPM: 920,
      BatteryVoltage: 12.1,
      BrakePressure: 5000,
    },
    {
      Timestamp: 0.05,
      VehicleSpeed: 39.3,
      EngineRPM: 860,
      BatteryVoltage: 11.9,
      BrakePressure: 4700,
    },
  ];

  const availableSignals = [
    "VehicleSpeed",
    "EngineRPM",
    "BatteryVoltage",
    "BrakePressure",
  ];

  return (
  <div className="mt-8 bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
    {/* header */}
     <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6"> 
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-3">
            <TrendingUpDown  className="text-teal-400" size={24}/>
            Signal Trend Analysis
          </h2>

          <p className="text-slate-400 text-sm mt-1 pl-9">
            Visualize decoded CAN signal behavior over time
          </p>
        </div>
        <select
          value={selectedSignal}
          onChange={(e) =>
            setSelectedSignal(e.target.value)
          }
          className="bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-2 text-white"
        >
          {availableSignals.map((signal) => (
            <option
              key={signal}
              value={signal}
            >
              {signal}
            </option>
          ))}
        </select>
     </div>

     {/* chart */}
      <div className="h-[400px]">

        <ResponsiveContainer
          width="100%"
          height="100%"
        >
          <LineChart data={chartData}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#334155"
            />

            <XAxis
              dataKey="Timestamp"
              stroke="#94A3B8"
            />

            <YAxis stroke="#94A3B8" />

            <Tooltip
              contentStyle={{
                backgroundColor: "#0f172a",
                border: "1px solid #334155",
                borderRadius: "8px",
              }}
            />

            <Line
              type="monotone"
              dataKey={selectedSignal}
              stroke="#3B82F6"
              strokeWidth={3}
              dot={false}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>

      </div>

      {/* quick stats */}
      <div className="grid md:grid-cols-3 gap-4 mt-6">

        <div className="bg-slate-800 rounded-xl p-4">
          <p className="text-slate-400 text-sm">
            Selected Signal
          </p>

          <h3 className="text-white text-xl font-semibold">
            {selectedSignal}
          </h3>
        </div>

        <div className="bg-slate-800 rounded-xl p-4">
          <p className="text-slate-400 text-sm">
            Data Points
          </p>

          <h3 className="text-white text-xl font-semibold">
            {chartData.length}
          </h3>
        </div>

        <div className="bg-slate-800 rounded-xl p-4">
          <p className="text-slate-400 text-sm">
            Time Range
          </p>

          <h3 className="text-white text-xl font-semibold">
            {chartData[0].Timestamp} -{" "}
            {chartData[chartData.length - 1].Timestamp}
          </h3>
        </div>

      </div>
  </div>
  );
}
