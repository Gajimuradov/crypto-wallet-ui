import {
  Area,
  AreaChart,
  ReferenceDot,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { PricePoint } from "../hooks/usePriceData";

interface PriceChartProps {
  data: PricePoint[];
  currentPrice: number;
}

export const PriceChart = ({ data, currentPrice }: PriceChartProps) => {
  const safeData = data.length
    ? data
    : [{ time: "--:--", price: 0, timestamp: Date.now() }];
  const minPrice = Math.min(...safeData.map((d) => d.price));
  const maxPrice = Math.max(...safeData.map((d) => d.price));
  const padding = (maxPrice - minPrice) * 0.4;
  const latestPoint = safeData[safeData.length - 1];

  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart
        data={safeData}
        margin={{ top: 10, right: 20, left: 6, bottom: 0 }}
      >
        <defs>
          <linearGradient id="priceGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ECBD75" stopOpacity={0.25} />
            <stop offset="55%" stopColor="#ECBD75" stopOpacity={0.08} />
            <stop offset="100%" stopColor="#ECBD75" stopOpacity={0} />
          </linearGradient>
        </defs>
        <XAxis dataKey="timestamp" type="number" hide domain={["dataMin", "dataMax"]} />
        <YAxis
          domain={[minPrice - padding, maxPrice + padding]}
          hide={true}
        />
        <Tooltip
          content={({ active, payload }) => {
            if (active && payload && payload.length) {
              return (
                <div className="bg-[#222222] px-3 py-2 rounded-lg border border-[#ffffff1a]">
                  <p className="text-white text-xs">
                    {payload[0].value?.toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </p>
                  <p className="text-[#ffffff80] text-xs">
                    {payload[0].payload.time}
                  </p>
                </div>
              );
            }
            return null;
          }}
        />
        <Area
          type="monotone"
          dataKey="price"
          stroke="#ECBD75"
          strokeWidth={2}
          fill="url(#priceGradient)"
          animationDuration={300}
        />
        <ReferenceLine
          y={currentPrice}
          stroke="#97fca6"
          strokeWidth={1.5}
          strokeOpacity={0.5}
        />
        {latestPoint && (
          <ReferenceDot
            x={latestPoint.timestamp}
            y={currentPrice}
            r={4}
            fill="#ffffff"
            stroke="#1b1b1b"
            strokeWidth={1.5}
          />
        )}
      </AreaChart>
    </ResponsiveContainer>
  );
};
