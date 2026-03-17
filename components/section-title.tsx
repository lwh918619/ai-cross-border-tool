import React from "react";

type SectionTitleProps = {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
};

export function SectionTitle({
  eyebrow,
  title,
  description,
  align = "left"
}: SectionTitleProps) {
  const alignment = align === "center" ? "text-center" : "text-left";

  return (
    <div className={`mb-10 ${alignment}`}>
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d8674d]">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl md:text-4xl">{title}</h2>
      <p className="mt-3 text-sm text-muted md:text-base">{description}</p>
    </div>
  );
}





