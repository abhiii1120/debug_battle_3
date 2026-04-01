import { useState, useEffect } from "react";
import { useHabit } from "../context/HabitContext";

const HabitItem = ({ habit }) => {
  const { toggleHabit, deleteHabit, updateHabit, getStreak } = useHabit();
  const [editing, setEditing] = useState(false);
  const [editData, setEditData] = useState({ ...habit });

  useEffect(() => {
    setEditData({ ...habit });
  }, [habit]);

  if (!habit || !habit.id) {
    return null;
  }

  const today = new Date().toISOString().split("T")[0];
  const isDoneToday = habit.completedDates?.includes(today) || false;
  const streak = getStreak(habit.completedDates || []);

  const handleSave = () => {
    updateHabit(habit.id, editData);
    setEditing(false);
  };

  const getDaysRemaining = () => {
    if (!habit.startDate || !habit.targetDays) return null;
    
    const startDate = new Date(habit.startDate);
    const currentDate = new Date();
    const targetDate = new Date(startDate);
    targetDate.setDate(startDate.getDate() + parseInt(habit.targetDays));
    
    const diffTime = targetDate - currentDate;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    return diffDays;
  };

  const daysRemaining = getDaysRemaining();

  if (editing) {
    return (
      <div className="p-4 bg-white rounded-lg border border-slate-200 transition-all shadow-sm space-y-3">
        <span className="text-xs font-semibold text-slate-500 uppercase">
          Edit Habit
        </span>

        <input
          className="w-full px-3 py-2 rounded border border-slate-300 focus:border-indigo-500 outline-none text-sm mb-2"
          value={editData.habitName || ""}
          onChange={(e) => setEditData({ ...editData, habitName: e.target.value })}
          placeholder="Habit name"
        />

    
        <div className="grid grid-cols-2 gap-2">
          <select
            value={editData.priority || "medium"}
            onChange={(e) => setEditData({ ...editData, priority: e.target.value })}
            className="px-2 py-2 rounded border border-slate-200 text-sm bg-white"
          >
            <option value="low">Low Priority</option>
            <option value="medium">Medium Priority</option>
            <option value="high">High Priority</option>
          </select>

          <select
            value={editData.category || "mindset"}
            onChange={(e) => setEditData({ ...editData, category: e.target.value })}
            className="px-2 py-2 rounded border border-slate-200 text-sm bg-white"
          >
            <option value="health">Health</option>
            <option value="focus">Focus</option>
            <option value="growth">Growth</option>
            <option value="mindset">Mindset</option>
          </select>
        </div>

        <div className="flex gap-2 pt-2">
          <button
            onClick={handleSave}
            className="flex-1 py-2 bg-indigo-600 text-white rounded font-medium text-sm hover:bg-indigo-700"
          >
            Save Changes
          </button>
          <button
            onClick={() => setEditing(false)}
            className="px-4 py-2 text-slate-600 rounded font-medium text-sm border border-slate-200"
          >
            Cancel
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`p-4 bg-white rounded-lg border border-slate-200 transition-all opacity-75 ${isDoneToday ? "border-indigo-200 bg-indigo-50/30" : "border-slate-200"}`}>
      <div className="flex justify-between items-start">
        <div className="flex flex-col">
        <div className="flex-1 flex gap-2 items-center mb-1">
          <span className="text-[10px] font-bold uppercase text-indigo-600">
            {habit.category || 'general'}
          </span>
          <span className={`text-[10px] font-bold uppercase px-1.5 py-0.5 rounded  ${
            habit.priority === "high" ? "text-red-600 bg-red-50" :
            habit.priority === "medium" ? "text-amber-600 bg-amber-50" : "text-emerald-600 bg-emerald-50"
          }`}>
            {habit.priority || 'medium'}
          </span>
        </div>
        <h3 className={`text-lg font-bold mb-3 ${isDoneToday ? "line-through text-slate-400" : "text-slate-800"}`}>
        {habit.habitName || 'Unnamed Habit'}
      </h3>
      </div>
        <div className="text-right ml-4">
          <div className="flex items-center justify-end text-slate-700">
          <span className="text-sm font-bold">{streak} <span className="ml-1 text-orange-500 font-black text-xs">^^</span></span>
          </div>
          <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-tight">Streak</p>
        </div>
      </div>

      

      <div className="flex items-center justify-between pt-4 border-t border-slate-100">
        <div className="text-xs">
        <span className="text-slate-400 block font-medium uppercase">Goal</span>
        <span className="font-semibold text-slate-700">
          {habit.dailyGoal || 0} {habit.unit || 'mins'}
        </span>
        </div>

      <div className="flex items-center gap-3">
        <div className="flex gap-1">
        <button
          onClick={() => setEditing(true)}
          className="p-1.5 text-slate-600 hover:text-blue-900 transition-colors"
        >
          Edit
        </button>
        <button
          onClick={() => deleteHabit(habit.id)}
          className="p-1.5 text-slate-700 hover:text-red-500 transition-colors"
        >
          Delete
        </button>
        </div>
        <button
          onClick={() => toggleHabit(habit.id)}
          className={`px-4 py-2 rounded text-sm font-semibold transition-colors hover:bg-indigo-700 ${
            isDoneToday
              ? " bg-slate-100 text-slate-500 hover:bg-slate-200" 
              : "bg-indigo-500 text-white hover:bg-indigo-600"
          }`}
        >
          {isDoneToday ? 'Completed' : 'Complete'}
        </button>
      </div>
      </div>
    </div>
  );
};

export default HabitItem;