// src/components/dashboard/StudentProgressChart.js
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';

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

const StudentProgressChart = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height={400}>
      <BarChart data={data} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
        <XAxis type="number" domain={[0, 100]} unit="%" />
        <YAxis dataKey="courseTitle" type="category" width={150} scale="band" />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(0, 185, 128, 0.1)' }} />
        <Legend verticalAlign="top" />
        <Bar dataKey="completionPercentage" name="Completion" barSize={30}>
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.completionPercentage >= 100 ? '#00b981' : '#3abff8'} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
};

export default StudentProgressChart;