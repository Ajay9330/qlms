// src/components/dashboard/OverallProgressChart.js
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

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
    <ResponsiveContainer width="100%" height={400}>
      <BarChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 70 }}>
        <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
        <XAxis dataKey="courseTitle" angle={-45} textAnchor="end" interval={0} />
        <YAxis domain={[0, 100]} unit="%" />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(139, 92, 246, 0.1)' }} />
        <Legend verticalAlign="top" />
        <Bar dataKey="averageCompletion" name="Average Completion" fill="#8884d8" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default OverallProgressChart;