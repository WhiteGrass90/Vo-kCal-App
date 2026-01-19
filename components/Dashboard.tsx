import React from 'react';
import { FoodItem, DailyGoal } from '../types';
import { ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface DashboardProps {
  logs: FoodItem[];
  goal: DailyGoal;
  todayTotals: { calories: number; protein: number; carbs: number; fat: number };
}

const Dashboard: React.FC<DashboardProps> = ({ logs, goal, todayTotals }) => {
  const percentage = Math.min(100, Math.round((todayTotals.calories / goal.calories) * 100));
  const remaining = Math.max(0, goal.calories - todayTotals.calories);
  
  return (
    <div className="pb-32 animate-fade-in">
      
      {/* Top Section */}
      <div className="flex justify-between items-end mb-8 pt-2">
         <div>
            <h1 className="text-3xl font-extrabold text-stone-900 tracking-tight">Today</h1>
            <p className="text-stone-400 font-medium">Keep it balanced.</p>
         </div>
         <div className="w-10 h-10 rounded-full bg-stone-100 border border-stone-200 flex items-center justify-center">
            <span className="text-sm font-bold text-stone-600">JD</span>
         </div>
      </div>

      {/* Hero "Bento" Grid */}
      <div className="grid grid-cols-3 gap-3 mb-8">
         
         {/* Main Calorie Card (Large Wide) */}
         <div className="col-span-3 bg-stone-900 rounded-[2rem] p-6 text-white relative overflow-visible shadow-xl shadow-stone-200">
            <div className="relative z-10 flex justify-between items-center h-full gap-4">
               <div>
                  <p className="text-stone-400 text-xs font-bold uppercase tracking-wider mb-2">Calories Left</p>
                  <div className="text-6xl font-bold tracking-tighter leading-none">{remaining}</div>
                  <p className="text-stone-500 text-sm font-medium mt-1">/ {goal.calories} kcal goal</p>
               </div>
               
               {/* Fixed Chart Container */}
               <div className="w-28 h-28 relative flex-shrink-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={[{ value: todayTotals.calories }, { value: remaining }]}
                        cx="50%"
                        cy="50%"
                        innerRadius={38}
                        outerRadius={48}
                        startAngle={90}
                        endAngle={-270}
                        dataKey="value"
                        stroke="none"
                        cornerRadius={8}
                        paddingAngle={2}
                      >
                        <Cell fill="#FFFFFF" />
                        <Cell fill="#333333" />
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute inset-0 flex items-center justify-center">
                     <span className="text-sm font-bold">{percentage}%</span>
                  </div>
               </div>
            </div>
            
            {/* Subtle Pattern */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
         </div>

         {/* Macro Cards - 3 Columns */}
         
         {/* Protein */}
         <div className="bg-blue-50 rounded-[1.25rem] p-4 flex flex-col justify-between aspect-square shadow-sm">
            <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-lg">🥩</div>
            <div className="mt-1">
               <p className="text-blue-900 font-bold text-lg leading-tight">{Math.round(todayTotals.protein)}g</p>
               <p className="text-blue-400 text-[10px] font-bold uppercase tracking-wider">Protein</p>
            </div>
         </div>

         {/* Carbs */}
         <div className="bg-amber-50 rounded-[1.25rem] p-4 flex flex-col justify-between aspect-square shadow-sm">
            <div className="w-8 h-8 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center text-lg">🥖</div>
            <div className="mt-1">
               <p className="text-amber-900 font-bold text-lg leading-tight">{Math.round(todayTotals.carbs)}g</p>
               <p className="text-amber-400 text-[10px] font-bold uppercase tracking-wider">Carbs</p>
            </div>
         </div>

         {/* Fat */}
         <div className="bg-rose-50 rounded-[1.25rem] p-4 flex flex-col justify-between aspect-square shadow-sm">
            <div className="w-8 h-8 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center text-lg">🥑</div>
            <div className="mt-1">
               <p className="text-rose-900 font-bold text-lg leading-tight">{Math.round(todayTotals.fat)}g</p>
               <p className="text-rose-400 text-[10px] font-bold uppercase tracking-wider">Fat</p>
            </div>
         </div>
      </div>

      {/* Meals List */}
      <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-stone-100">
         <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-stone-900">Logged Meals</h3>
            <span className="text-xs font-bold bg-stone-100 text-stone-500 px-2 py-1 rounded-lg">{logs.length}</span>
         </div>

         {logs.length === 0 ? (
            <div className="py-8 text-center border-2 border-dashed border-stone-100 rounded-2xl">
               <p className="text-2xl mb-2">🍽️</p>
               <p className="text-stone-400 font-medium text-sm">No meals yet</p>
            </div>
         ) : (
            <div className="space-y-6">
               {logs.slice().reverse().map((item) => (
                  <div key={item.id} className="flex items-start gap-4">
                     <div className="w-12 h-12 rounded-2xl bg-stone-50 flex items-center justify-center text-2xl shrink-0">
                        {item.emoji || '🥘'}
                     </div>
                     <div className="flex-1 min-w-0 pt-1">
                        <div className="flex justify-between items-start">
                           <h4 className="font-bold text-stone-800 text-base truncate pr-4 capitalize">{item.name}</h4>
                           <span className="font-bold text-stone-900 whitespace-nowrap">{item.calories}</span>
                        </div>
                        <div className="flex justify-between items-center mt-1">
                           <p className="text-sm text-stone-400 truncate">{item.quantity}</p>
                           <span className="text-[10px] font-bold uppercase text-stone-300 tracking-wider">{item.mealType}</span>
                        </div>
                     </div>
                  </div>
               ))}
            </div>
         )}
      </div>
    </div>
  );
};

export default Dashboard;