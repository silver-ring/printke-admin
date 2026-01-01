interface StatCardProps {
  title: string;
  value: string | number;
  icon: string;
  trend?: number;
  trendLabel?: string;
}

const StatCard = ({ title, value, icon, trend, trendLabel }: StatCardProps) => {
  const isPositive = trend && trend > 0;
  const isNegative = trend && trend < 0;

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">{value}</p>
          {trend !== undefined && (
            <div className="flex items-center mt-2">
              <span
                className={`text-sm font-medium ${
                  isPositive ? 'text-green-600' : isNegative ? 'text-red-600' : 'text-gray-600'
                }`}
              >
                {isPositive && '↑'} {isNegative && '↓'} {Math.abs(trend)}%
              </span>
              {trendLabel && <span className="text-xs text-gray-500 ml-2">{trendLabel}</span>}
            </div>
          )}
        </div>
        <div className="text-4xl">{icon}</div>
      </div>
    </div>
  );
};

export default StatCard;
