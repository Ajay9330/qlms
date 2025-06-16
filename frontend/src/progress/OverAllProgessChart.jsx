import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

// Custom XAxis tick to prevent overlap
const CustomXAxisTick = ({ x, y, payload }) => {
  const text = payload.value.length > 14 ? payload.value.slice(0, 14) + '…' : payload.value;
  return (
    <g transform={`translate(${x},${y})`}>
      <text
        x={0}
        y={0}
        dy={16}
        textAnchor="end"
        fill="#666"
        fontSize={12}
        transform="rotate(-45)"
      >
        {text}
      </text>
    </g>
  );
};

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="p-2 bg-base-200 border border-base-300 rounded-md shadow-lg">
        <p className="font-bold">{label}</p>
        <p className="text-primary">{`Avg. Completion: ${payload[0].value.toFixed(1)}%`}</p>
      </div>
    );
  }
  return null;
};

const OverallProgressChart = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height={500}>
      <BarChart
        data={data}
        margin={{ top: 5, right: 20, left: 10, bottom: 90 }} // Increased bottom margin
      >
        <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
        <XAxis
          dataKey="courseTitle"
          interval={0}
          tick={<CustomXAxisTick />}
        />
        <YAxis domain={[0, 100]} unit="%" />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(139, 92, 246, 0.1)' }} />
        <Legend verticalAlign="top" />
        <Bar
          dataKey="averageCompletion"
          name="Average Completion"
          fill="#8884d8"
          radius={[4, 4, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default OverallProgressChart;
