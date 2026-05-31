import { TrendingUp, TrendingDown } from "lucide-react";

export default function StatsCard({
  title,
  value,
  icon: Icon,
  trend,
  trendDirection = "up",
  color = "indigo",
  subtitle,
}) {
  const colorClasses = {
    indigo: {
      bg: "bg-indigo-50",
      icon: "text-indigo-600",
      text: "text-indigo-700",
    },
    green: {
      bg: "bg-green-50",
      icon: "text-green-600",
      text: "text-green-700",
    },
    blue: {
      bg: "bg-blue-50",
      icon: "text-blue-600",
      text: "text-blue-700",
    },
    purple: {
      bg: "bg-purple-50",
      icon: "text-purple-600",
      text: "text-purple-700",
    },
  };

  const colors = colorClasses[color] || colorClasses.indigo;

  return (
    <div className="bg-white rounded-xl shadow border border-gray-200 p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className={`${colors.bg} p-3 rounded-lg`}>
          {Icon && <Icon className={`${colors.icon} w-6 h-6`} />}
        </div>
        {trend && (
          <div className={`flex items-center gap-1 text-sm font-semibold ${trendDirection === "up" ? "text-green-600" : "text-red-600"}`}>
            {trendDirection === "up" ? (
              <TrendingUp size={16} />
            ) : (
              <TrendingDown size={16} />
            )}
            {trend}
          </div>
        )}
      </div>

      <p className="text-gray-600 text-sm font-medium">{title}</p>
      <p className="text-3xl font-bold text-gray-900 my-2">{value}</p>
      {subtitle && (
        <p className="text-gray-500 text-xs">{subtitle}</p>
      )}
    </div>
  );
}
