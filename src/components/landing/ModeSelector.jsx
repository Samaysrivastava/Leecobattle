import { Scale, BriefcaseBusiness, Flame } from "lucide-react";

const modes = [
  {
    id: "ai_judge",
    label: "AI Judge",
    icon: Scale,
  },
  {
    id: "recruiter",
    label: "Recruiter",
    icon: BriefcaseBusiness,
  },
  {
    id: "roast",
    label: "Roast",
    icon: Flame,
  },
];

const ModeSelector = ({ value, onChange }) => {
  return (
    <div className="flex flex-col items-center">
      {/* Title */}
      <p className="mb-5 text-sm font-medium tracking-wide text-zinc-400">
        Choose Battle Mode
      </p>

      {/* Buttons */}
      <div className="flex flex-wrap justify-center gap-4">
        {modes.map((mode) => {
          const Icon = mode.icon;
          const active = value === mode.id;

          return (
            <button
              key={mode.id}
              type="button"
              onClick={() => onChange(mode.id)}
              className={`
                flex items-center gap-2
                rounded-xl
                border
                px-6
                py-3
                text-sm
                font-semibold
                transition-all
                duration-300
                ${
                  active
                    ? "border-violet-500 bg-violet-600 text-white shadow-[0_0_20px_rgba(124,58,237,0.45)]"
                    : "border-zinc-700 bg-zinc-900 text-zinc-300 hover:border-violet-500 hover:bg-violet-600/10 hover:text-white"
                }
              `}
            >
              <Icon size={18} />
              {mode.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ModeSelector;