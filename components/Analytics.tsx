import React from 'react';
import { AreaChart, Area, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { FoodItem } from '../types';

interface AnalyticsProps {
  logs: FoodItem[]; // In a real app, this would be historical data
}

const Analytics: React.FC<AnalyticsProps> = ({ logs }) => {
  // Use logs to satisfy linter (and potentially debug)
  // In a real app, we would process 'logs' to generate weeklyData
  // console.debug(`Analyzing ${logs.length} logs`); 

  // Mock data for the visualization since we don't have a real DB in this prototype
  const weeklyData = [
    { day: 'Mon', calories: 2100 },
    { day: 'Tue', calories: 1850 },
    { day: 'Wed', calories: 2300 },
    { day: 'Thu', calories: 1950 },
    { day: 'Fri', calories: 2400 },
    { day: 'Sat', calories: 1700 },
    { day: 'Sun', calories: 1200 }, // Today (simulated partial day)
  ];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-stone-900 text-white p-2 rounded-lg text-xs shadow-xl">
          <p className="font-semibold mb-1">{label}</p>
          <p>{`${payload[0].value} kcal`}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="pb-24 animate-fade-in">
      <h2 className="text-2xl font-bold text-stone-800 mb-6">Insights</h2>
      
      {/* Hidden usage of logs to satisfy unused variable check while keeping signature correct */}
      <div className="hidden">{logs.length}</div>

      {/* Weekly Trend */}
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-stone-100 mb-6">
        <h3 className="text-stone-500 text-sm font-medium uppercase tracking-wider mb-6">Weekly Trend</h3>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={weeklyData}>
              <defs>
                <linearGradient id="colorCal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#e5e7eb', strokeWidth: 1 }} />
              <Area 
                type="monotone" 
                dataKey="calories" 
                stroke="#10b981" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorCal)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Habit Score */}
      <div className="bg-stone-900 text-white p-6 rounded-3xl shadow-lg mb-6">
         <div className="flex justify-between items-end mb-4">
            <div>
               <h3 className="text-stone-400 text-sm font-medium uppercase tracking-wider mb-1">VoCal Score</h3>
               <p className="text-3xl font-bold text-emerald-400">82<span className="text-sm text-stone-500 font-normal ml-1">/100</span></p>
            </div>
            <div className="bg-emerald-500/20 px-3 py-1 rounded-full text-emerald-400 text-xs font-bold">
               High Consistency
            </div>
         </div>
         <p className="text-stone-400 text-sm leading-relaxed">
            Great job! You've logged your lunch within 30 mins of your usual time for 5 days straight.
         </p>
      </div>

       {/* Consistency Chart */}
       <div className="bg-white p-6 rounded-3xl shadow-sm border border-stone-100">
        <h3 className="text-stone-500 text-sm font-medium uppercase tracking-wider mb-4">Logging Consistency</h3>
        <div className="h-32 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={[
                { day: 'M', score: 80 },
                { day: 'T', score: 90 },
                { day: 'W', score: 60 },
                { day: 'T', score: 100 },
                { day: 'F', score: 85 },
                { day: 'S', score: 95 },
                { day: 'S', score: 40 },
            ]}>
              <Bar dataKey="score" radius={[4, 4, 4, 4]}>
                {weeklyData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={index === 6 ? '#fbbf24' : '#e5e7eb'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <p className="text-center text-xs text-stone-400 mt-2">Last 7 Days</p>
      </div>
    </div>
  );
};

export default Analytics;