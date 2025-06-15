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
  PieChart,
  Pie,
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

// Custom label for PieChart to show all, including 0%
const renderCustomPieLabel = ({ name, percent, value }) =>
  `${name} (${value === 0.01 ? 0 : value}%)`;

// For PieChart only: replace 0% with 0.01 to force a tiny slice
function getPieData(data) {
  return data.map(d =>
    d.completionPercentage === 0
      ? { ...d, completionPercentage: 0.01 }
      : d
  );
}

const StudentProgressCharts = ({ data }) => {
  // Prepare pie data
  const pieData = getPieData(data);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 ">
      {/* 1. Vertical Bar Chart */}
      <div>
        <h3 className="font-bold mb-2">Bar Chart</h3>
        <ResponsiveContainer width="100%" height={300}>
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

      {/* 2. Line Chart */}
      <div>
        <h3 className="font-bold mb-2">Line Chart</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart
            data={data}
            margin={{ top: 5, right: 30, left: 20, bottom: 80 }}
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
            <Line type="monotone" dataKey="completionPercentage" name="Completion" stroke="#3abff8" strokeWidth={3} activeDot={{ r: 8 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* 3. Pie Chart */}
      <div>
        <h3 className="font-bold mb-2">Pie Chart</h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Tooltip content={<CustomTooltip />} />
            <Legend verticalAlign="bottom" />
            <Pie
              data={pieData}
              dataKey="completionPercentage"
              nameKey="courseTitle"
              cx="50%"
              cy="50%"
              outerRadius={90}
              label={renderCustomPieLabel}
              labelLine={true}
            >
              {pieData.map((entry, index) => (
                <Cell
                  key={`cell-pie-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default StudentProgressCharts;
