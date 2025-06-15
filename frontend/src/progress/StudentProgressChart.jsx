import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
  LineChart,
  Line,
  AreaChart,
  Area,
} from 'recharts';

// Chart colors
const COLORS = ['#3abff8', '#00b981', '#f472b6', '#fbbf24', '#818cf8', '#fb7185'];

// Custom Tooltip
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="p-2 bg-base-200 border border-base-300 rounded-md shadow-lg">
        <p className="font-bold">{label}</p>
        <p className="text-success">{`Completion: ${payload[0].value.toFixed(1)}%`}</p>
      </div>
    );
  }
  return null;
};

// Custom tick for XAxis to prevent overlap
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

const StudentProgressCharts = ({ data }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 ">
      {/* 1. Vertical Bar Chart */}
      <div>
        <h3 className="font-bold mb-2">Bar Chart</h3>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart
            data={data}
            margin={{ top: 5, right: 30, left: 20, bottom: 80 }}
          >
            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.5} />
            <XAxis
              dataKey="courseTitle"
              type="category"
              interval={0}
              height={80}
              tick={<CustomXAxisTick />}
            />
            <YAxis
              type="number"
              domain={[0, 100]}
              unit="%"
              tickFormatter={value => `${value}`}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(0, 185, 128, 0.1)' }} />
            <Legend verticalAlign="top" />
            <Bar dataKey="completionPercentage" name="Completion">
              {data.map((entry, index) => (
                <Cell
                  key={`cell-bar-v-${index}`}
                  fill={entry.completionPercentage >= 100 ? '#00b981' : COLORS[index % COLORS.length]}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>



      {/* 3. Area Chart (replaces Pie Chart) */}
      <div>
        <h3 className="font-bold mb-2">Area Chart</h3>
        <ResponsiveContainer width="100%" height={350}>
          <AreaChart
            data={data}
            margin={{ top: 5, right: 30, left: 20, bottom: 40 }}
          >
            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.5} />
            <XAxis
              dataKey="courseTitle"
              interval={0}
              height={80}
              tick={<CustomXAxisTick />}
            />
            <YAxis
              domain={[0, 100]}
              unit="%"
              tickFormatter={value => `${value}`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend verticalAlign="top" />
            <Area
              type="monotone"
              dataKey="completionPercentage"
              name="Completion"
              stroke="#3abff8"
              fill="#3abff8"
              fillOpacity={0.2}
              activeDot={{ r: 8 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default StudentProgressCharts;
