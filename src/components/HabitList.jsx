import { useHabit } from "../context/HabitContext";
import HabitItem from "./HabitItem";

const HabitList = () => {
  const { habits, showAll, setShowAll } = useHabit();

  const today = new Date().toISOString().split("T")[0];

  const completedToday = habits.filter((h) =>
    h.completedDates.includes(today)
  ).length;

  const progressPercent =
    habits.length > 0 ? Math.round((completedToday / habits.length) * 100) : 0;

  const topCategory = habits.reduce((acc, h) => {
    acc[h.category] = (acc[h.category] || 0) + 1;
    return acc;
  }, {});

 const mainFocus =
  Object.keys(topCategory).length > 0
    ? Object.keys(topCategory).reduce((a, b) =>
        topCategory[a] > topCategory[b] ? a : b,
        Object.keys(topCategory)[0] 
      )
    : "None";

  const highPriorityCount = habits.filter((h) => h.priority === "high").length;

  if (habits.length === 0) return null;

  const visibleHabits = showAll ? habits : habits.slice(0, 3);

  const progressLabel =
    progressPercent === 100 ? "All caught up!" : `Keep going`;

    console.log(habits)

  return (
    <div className="max-w-md mx-auto mt-6 px-4 pb-20">

      <div className="bg-white border border-slate-200 rounded-2xl p-5 mb-6 shadow-sm">
        <div className="flex justify-between items-start mb-3">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">
              Daily Progress
            </span>
            <h2 className="text-2xl font-bold text-slate-800 mt-0.5">
              {progressLabel}
            </h2>
          </div>
          <span className="text-sm font-semibold text-slate-500 mt-1">
            {completedToday} / {habits.length}
          </span>
        </div>

        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden mb-5">
          <div
            className="h-full bg-indigo-500 rounded-full transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div className="grid grid-cols-2 gap-4 mt-5 pt-4 border-t border-slate-100">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">
              Focus
            </span>
            <p className="text-sm font-semibold text-slate-700 mt-0.5 capitalize">
              {mainFocus}
            </p>
          </div>
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">
              Priority
            </span>
            <p className="text-sm font-semibold text-slate-700 mt-0.5">
              {highPriorityCount} High Tasks
            </p>
          </div>
        </div>
      </div>
    <div className="flex items-center justify-between mb-3">
      <p className="text-xs font-bold uppercase text-slate-500">
        Your Routine
      </p>
       {habits.length > 3 && (
        <button
          onClick={() => setShowAll(!showAll)}
          className="text-xs font-semibold text-indigo-600 hover:underline"
        >
          {showAll ? "Show less" : `View all (${habits.length})`}
        </button>
      )}
    </div>

      <div className="space-y-3">
        {visibleHabits.map((habit, index) => (
          <HabitItem key={habit.id} habit={habit} />
        ))}
      </div>


     
    </div>
  );
};

export default HabitList;