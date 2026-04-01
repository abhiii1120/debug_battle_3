import { useForm } from "react-hook-form";
import { useHabit } from "../context/HabitContext";

const HabitForm = () => {
  const { addHabit } = useHabit();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      unit: "minutes",
      startDate: new Date().toISOString().split("T")[0],
      category: "mindset",
      priority: "medium",
    },
  });

  const onCommit = (values) => {
    const payload = {
      ...values,
      id: crypto.randomUUID(),
      completed: false,
    };

    addHabit(payload);
    reset();
  };

  return (
    <div className="w-full bg-white p-1">
      <form onSubmit={handleSubmit(onCommit)} className="space-y-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-slate-600">
            Habit Name
          </label>
          <input
            {...register("habitName", { required: "Please enter a name" })}
            className="w-full px-3 py-2 rounded-md border border-slate-300 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-placeholder text-sm text-slate-800 "
            placeholder="e.g. Morning Exercise"
          />
          {errors.habitName && (
            <p className="text-xs text-red-600 mt-0.5">
              {errors.habitName.message}
            </p>
          )}{" "}
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-slate-600">
              Daily Goal
            </label>
            <input
              type="number"
              {...register("dailyGoal", { required: "Please enter a number" })}
              className="w-full px-3 py-2 rounded-md border border-slate-300 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-placeholder text-sm text-slate-800 "
              placeholder="30"
            />
            
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-slate-600">Unit</label>
            <select
              {...register("unit")}
              className="w-full px-3 py-2 rounded-md border border-slate-300 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-placeholder text-sm text-slate-800"
            >
              <option value="minutes">Minutes</option>
              <option value="pages">Pages</option>
              <option value="reps">Reps</option>
              <option value="liters">Liters</option>
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-slate-600">
              Start Date
            </label>
            <input
              type="date"
              {...register("startDate")}
              className="w-full px-3 py-2 rounded-md border border-slate-300 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-placeholder text-sm text-slate-800"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-slate-600">
              Category
            </label>
            <select
              {...register("category")}
              className="w-full px-3 py-2 rounded-md border border-slate-300 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-placeholder text-sm text-slate-800"
            >
              <option value="health">Health</option>
              <option value="focus">Focus</option>
              <option value="growth">Growth</option>
              <option value="mindset">Mindset</option>
            </select>
          </div>
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-slate-600">
            Motivation
          </label>
          <textarea
            {...register("motivation")}
            rows={2}
            className="w-full px-3 py-2 rounded-md border border-slate-300 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-placeholder text-sm text-slate-800 resize-none"
            placeholder="Why is this important to you?"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-slate-600">
            Priority level
          </label>
          <div className="grid grid-cols-3 gap-2">
            {["low", "medium", "high"].map((level) => (
              <label
                key={level}
                className="flex items-center gap-2 cursor-pointer"
              >
                <input
                  type="radio"
                  value={level}
                  name={level}
                  {...register("priority")}
                  className="w-4 h-4 text-indigo-600 border-slate-300"
                />
                <span className="text-sm text-slate-600 capitalize">
                  {level}
                </span>
              </label>
            ))}
          </div>
        </div>
        <button
          type="submit"
          className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-md transition-colors active:bg-indigo-800 mt-2"
        >
          Create Habit
        </button>
      </form>
    </div>
  );
};

export default HabitForm;
