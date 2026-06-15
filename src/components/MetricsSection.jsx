
import MetricCard from "./MetricCard";

import {
  Database,
  AlertTriangle,
  HeartPulse,
  Wifi,
  Activity,
} from "lucide-react";

export default function MetricsSection() {
  const metrics = [
    {
      title: "Total Records",
      value: "20,000",
      icon: <Database size={30} />,
      color: "blue",
    },
    {
      title: "Detected Anomalies",
      value: "383",
      icon: <AlertTriangle size={30} />,
      color: "red",
    },
    {
      title: "System Health",
      value: "80.85/100",
      icon: <HeartPulse size={30} />,
      color: "green",
    },
    {
      title: "Communication Health",
      value: "100/100",
      icon: <Wifi size={30} />,
      color: "yellow",
    },
    {
      title: "UDS Messages",
      value: "0",
      icon: <Activity size={30} />,
      color: "purple",
    },
  ];

  return (
    <div className="mt-8">
      <h2 className="text-2xl font-bold text-white mb-5">
        Analysis Summary
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-5">
        {metrics.map((metric, index) => (
          <MetricCard
            key={index}
            title={metric.title}
            value={metric.value}
            icon={metric.icon}
            color={metric.color}
          />
        ))}
      </div>
    </div>
  );
}