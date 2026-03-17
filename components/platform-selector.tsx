import { PLATFORMS } from "@/lib/constants";
import { Platform } from "@/lib/types";

type PlatformSelectorProps = {
  value: Platform;
  onChange: (value: Platform) => void;
};

export function PlatformSelector({ value, onChange }: PlatformSelectorProps) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs text-muted">平台</label>
      <select
        className="h-11 rounded-xl border border-[#e6ddd3] bg-white px-3 text-sm"
        value={value}
        onChange={(event) => onChange(event.target.value as Platform)}
      >
        {PLATFORMS.map((platform) => (
          <option key={platform.value} value={platform.value}>
            {platform.label}
          </option>
        ))}
      </select>
    </div>
  );
}





