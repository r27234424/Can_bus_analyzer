
export default function MetricCard({
  title,
  value,
  icon,
  color = "blue",
}) {
  const colors = {
    blue: "border-blue-500/30 text-blue-400",
    green: "border-green-500/30 text-green-400",
    red: "border-red-500/30 text-red-400",
    yellow: "border-yellow-500/30 text-yellow-400",
    purple: "border-purple-500/30 text-purple-400",
  };

  return (
    <div
      className={`bg-zinc-900 border rounded-xl p-5 ${colors[color]}`}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-zinc-400 text-sm">
            {title}
          </p>

          <h2 className="text-3xl font-bold text-white mt-2">
            {value}
          </h2>
        </div>

        <div>{icon}</div>
      </div>
    </div>
  );
}