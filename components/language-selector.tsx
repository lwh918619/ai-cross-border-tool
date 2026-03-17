import { LANGUAGES } from "@/lib/constants";
import { Language } from "@/lib/types";

type LanguageSelectorProps = {
  value: Language;
  onChange: (value: Language) => void;
};

export function LanguageSelector({ value, onChange }: LanguageSelectorProps) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs text-muted">目标语种</label>
      <select
        className="h-11 rounded-xl border border-[#e6ddd3] bg-white px-3 text-sm"
        value={value}
        onChange={(event) => onChange(event.target.value as Language)}
      >
        {LANGUAGES.map((lang) => (
          <option key={lang.value} value={lang.value}>
            {lang.label}
          </option>
        ))}
      </select>
    </div>
  );
}





