interface StatCardProps {
  value: string;
  label: string;
  change?: number; // percentage
  prefix?: string;
  suffix?: string;
}

export default function StatCard({ value, label, change, prefix, suffix }: StatCardProps) {
  const isPositive = change !== undefined && change >= 0;
  const changeColor = change === undefined ? "" : isPositive ? "text-positive" : "text-negative";

  return (
    <div className="bg-surface rounded-xl border border-border p-5 text-center">
      <p className="text-3xl font-bold text-white mb-1">
        {prefix}
        {value}
        {suffix}
      </p>
      <p className="text-sm text-muted mb-2">{label}</p>
      {change !== undefined && (
        <span className={`text-sm font-medium ${changeColor}`}>
          {isPositive ? "▲" : "▼"} {Math.abs(change).toFixed(1)}%
        </span>
      )}
    </div>
  );
}
