import React, { useState, useMemo } from 'react';
import { FoodItem, DailyGoal, ViewState } from './types';
import Dashboard from './components/Dashboard';
import Analytics from './components/Analytics';
import VoiceLogger from './components/VoiceLogger';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>(ViewState.DASHBOARD);
  const [logs, setLogs] = useState<FoodItem[]>([]);
  
  // Default goal
  const [goal] = useState<DailyGoal>({
    calories: 2200,
    protein: 150,
    carbs: 250,
    fat: 70,
  });

  const todayTotals = useMemo(() => {
    return logs.reduce(
      (acc, item) => ({
        calories: acc.calories + item.calories,
        protein: acc.protein + item.protein,
        carbs: acc.carbs + item.carbs,
        fat: acc.fat + item.fat,
      }),
      { calories: 0, protein: 0, carbs: 0, fat: 0 }
    );
  }, [logs]);

  const handleLogSuccess = (newItems: Omit<FoodItem, 'id' | 'timestamp' | 'mealType'>[]) => {
    const timestamp = Date.now();
    
    // Determine meal type based on time of day
    const hour = new Date().getHours();
    let mealType: FoodItem['mealType'] = 'snack';
    if (hour >= 5 && hour < 11) mealType = 'breakfast';
    else if (hour >= 11 && hour < 16) mealType = 'lunch';
    else if (hour >= 16 && hour < 22) mealType = 'dinner';

    const itemsWithIds: FoodItem[] = newItems.map(item => ({
      ...item,
      id: Math.random().toString(36).substr(2, 9),
      timestamp,
      mealType
    }));

    setLogs(prev => [...prev, ...itemsWithIds]);
  };

  return (
    <div className="w-full min-h-[100dvh] bg-stone-50 text-stone-800 font-sans selection:bg-emerald-100 flex justify-center">
      {/* Main Container - removed max-h-screen to allow native scrolling */}
      <div className="w-full max-w-lg bg-white shadow-xl relative flex flex-col min-h-[100dvh]">
        
        {/* Header */}
        <header className="px-6 pt-safe-top pb-4 flex justify-between items-center bg-white/80 backdrop-blur-md sticky top-0 z-30 border-b border-stone-50">
          <div className="pt-4">
            <h1 className="text-2xl font-bold tracking-tight text-stone-900">VoCal</h1>
            <p className="text-xs text-stone-400 font-medium uppercase tracking-widest">
                {new Date().toLocaleDateString('en-IN', { weekday: 'long', month: 'short', day: 'numeric' })}
            </p>
          </div>
          <div className="pt-4">
              <button className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center border border-stone-200">
                 <span className="font-bold text-stone-500 text-sm">JD</span>
              </button>
          </div>
        </header>

        {/* Scrollable Content */}
        <main className="flex-1 px-4 sm:px-6 pb-32">
          {view === ViewState.DASHBOARD && (
            <Dashboard logs={logs} goal={goal} todayTotals={todayTotals} />
          )}
          {view === ViewState.ANALYTICS && (
            <Analytics logs={logs} />
          )}
        </main>

        {/* Floating Voice Logger (Positioned over content) */}
        {view === ViewState.DASHBOARD && (
           <div className="fixed bottom-24 left-0 flex justify-center w-full max-w-lg mx-auto right-0 z-40 pointer-events-none">
              <div className="pointer-events-auto">
                 <VoiceLogger onLogSuccess={handleLogSuccess} />
              </div>
           </div>
        )}

        {/* Bottom Navigation */}
        <nav className="h-20 bg-white/95 backdrop-blur-xl border-t border-stone-100 flex justify-around items-center px-2 pb-safe-bottom fixed bottom-0 w-full max-w-lg z-30">
          <button 
            onClick={() => setView(ViewState.DASHBOARD)}
            className={`p-4 rounded-2xl flex flex-col items-center gap-1.5 transition-all ${view === ViewState.DASHBOARD ? 'text-stone-900 scale-105' : 'text-stone-400 hover:text-stone-600'}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill={view === ViewState.DASHBOARD ? "currentColor" : "none"} stroke="currentColor" strokeWidth={view === ViewState.DASHBOARD ? 0 : 2} className="w-6 h-6">
              <path d="M11.47 3.84a.75.75 0 011.06 0l8.69 8.69a.75.75 0 101.06-1.06l-8.689-8.69a2.25 2.25 0 00-3.182 0l-8.69 8.69a.75.75 0 001.061 1.06l8.69-8.69z" />
              <path d="M12 5.432l8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 01-.75-.75v-4.5a.75.75 0 00-.75-.75h-3a.75.75 0 00-.75.75V21a.75.75 0 01-.75.75H5.625a1.875 1.875 0 01-1.875-1.875v-6.198a2.29 2.29 0 00.091-.086L12 5.43z" />
            </svg>
            <span className="text-[10px] font-bold tracking-wide">Today</span>
          </button>

          <div className="w-16"></div> {/* Spacer for the Floating Button */}

          <button 
            onClick={() => setView(ViewState.ANALYTICS)}
            className={`p-4 rounded-2xl flex flex-col items-center gap-1.5 transition-all ${view === ViewState.ANALYTICS ? 'text-stone-900 scale-105' : 'text-stone-400 hover:text-stone-600'}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill={view === ViewState.ANALYTICS ? "currentColor" : "none"} stroke="currentColor" strokeWidth={view === ViewState.ANALYTICS ? 0 : 2} className="w-6 h-6">
              <path fillRule="evenodd" d="M2.25 13.5a8.25 8.25 0 018.25-8.25.75.75 0 01.75.75v6.75H18a.75.75 0 01.75.75 8.25 8.25 0 01-16.5 0zm1.5 0a6.75 6.75 0 006.75 6.75v-6.75H3.75z" clipRule="evenodd" />
              <path d="M12 10.5v-8.25a.75.75 0 01.75.75 6 6 0 016 6 .75.75 0 01-.75.75H12a.75.75 0 01-.75-.75z" />
            </svg>
            <span className="text-[10px] font-bold tracking-wide">Trends</span>
          </button>
        </nav>
      </div>
    </div>
  );
};

export default App;