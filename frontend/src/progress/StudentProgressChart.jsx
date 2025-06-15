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
  LabelList,
} from 'recharts';

const COLORS = ['#3abff8', '#00b981', '#f472b6', '#fbbf24', '#818cf8', '#fb7185'];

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

const StudentProgressCharts = ({ data }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 ">
      {/* 1. Vertical Bar Chart */}
      <div>
        <h3 className="font-bold mb-2">Bar Chart</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart
            data={data}
            margin={{ top: 5, right: 30, left: 20, bottom: 45 }}
          >
            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.5} />
            <XAxis
              dataKey="courseTitle"
              type="category"
              angle={-45}
              textAnchor="end"
              interval={0}
              height={70}
            />
            <YAxis
              type="number"
              domain={[0, 100]}
              unit="%"
              tickFormatter={value => `${value}%`}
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
            margin={{ top: 5, right: 30, left: 20, bottom: 45 }}
          >
            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.5} />
            <XAxis
              dataKey="courseTitle"
              angle={-45}
              textAnchor="end"
              interval={0}
              height={70}
            />
            <YAxis
              domain={[0, 100]}
              unit="%"
              tickFormatter={value => `${value}%`}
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
              data={data}
              dataKey="completionPercentage"
              nameKey="courseTitle"
              cx="50%"
              cy="50%"
              outerRadius={90}
              label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
            >
              {data.map((entry, index) => (
                <Cell
                  key={`cell-pie-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
              {/* <LabelList dataKey="courseTitle" position="outside" /> */}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default StudentProgressCharts;
