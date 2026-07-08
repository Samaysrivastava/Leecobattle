import { User, Trophy, BarChart3 } from "lucide-react";
import ProfilePreview from "./ProfilePreview";

const UsernameInput = ({
  label,
  placeholder,
  value,
  onChange,
  preview,
}) => {
  return (
    <div className="w-full">
      {/* Label */}
      <label className="mb-3 flex items-center gap-2 text-sm font-medium text-zinc-300">
        <User size={16} className="text-violet-400" />
        {label}
      </label>

      {/* Input Card */}
      <div
        className="
          group
          rounded-2xl
          border
          border-zinc-800
          bg-zinc-950/70
          p-5
          transition-all
          duration-300
          hover:border-violet-500/60
          focus-within:border-violet-500
          focus-within:shadow-[0_0_25px_rgba(124,58,237,0.35)]
        "
      >
        <div className="flex items-center gap-3">
          <User
            size={20}
            className="text-zinc-500 transition group-focus-within:text-violet-400"
          />

          <input
            type="text"
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className="
              w-full
              bg-transparent
              text-white
              placeholder:text-zinc-500
              outline-none
              text-base
            "
          />
        </div>
      </div>

      {/* Profile Preview */}
      {preview && (
        <div className="mt-4">
          <ProfilePreview profile={preview} />
        </div>
      )}
    </div>
  );
};

export default UsernameInput;