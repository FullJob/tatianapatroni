import { ImageIcon } from "lucide-react";

export function Placeholder({
  label,
  className = "",
  ratio = "aspect-[4/5]",
}: {
  label: string;
  className?: string;
  ratio?: string;
}) {
  return (
    <div
      className={`${ratio} ${className} relative overflow-hidden rounded-sm border border-border bg-gradient-to-br from-sand via-champagne to-secondary flex items-center justify-center`}
    >
      <div className="absolute inset-0 opacity-40 [background-image:radial-gradient(circle_at_30%_30%,white_0,transparent_60%)]" />
      <div className="relative z-10 flex flex-col items-center gap-2 text-cocoa/70 px-4 text-center">
        <ImageIcon className="h-6 w-6" />
        <span className="text-[0.65rem] tracking-[0.28em] uppercase">{label}</span>
      </div>
    </div>
  );
}
