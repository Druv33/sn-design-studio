import { cn } from "@/lib/utils";

const base = "h-9 w-9 stroke-current fill-none";
const sw = { strokeWidth: 1.1, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export const ServiceIcons = {
  turnkey: ({ className }: { className?: string }) => (
    <svg viewBox="0 0 40 40" className={cn(base, className)} {...sw}>
      <path d="M6 34V17L20 6l14 11v17" />
      <path d="M15 34V23a5 5 0 0 1 10 0v11" />
      <path d="M3 34h34" />
    </svg>
  ),
  kitchen: ({ className }: { className?: string }) => (
    <svg viewBox="0 0 40 40" className={cn(base, className)} {...sw}>
      <rect x="5" y="20" width="30" height="14" rx="1" />
      <path d="M5 26h30M15 20v14M25 20v14" />
      <path d="M8 6h24v8H8z" />
      <path d="M12 6v8M16 6v8M20 6v8M24 6v8M28 6v8" />
    </svg>
  ),
  living: ({ className }: { className?: string }) => (
    <svg viewBox="0 0 40 40" className={cn(base, className)} {...sw}>
      <path d="M8 27v-6a4 4 0 0 1 4-4h16a4 4 0 0 1 4 4v6" />
      <path d="M4 27a3 3 0 0 1 6 0v3h20v-3a3 3 0 0 1 6 0v5H4z" />
      <path d="M8 32v3M32 32v3" />
      <ellipse cx="20" cy="8" rx="9" ry="3" />
    </svg>
  ),
  bedroom: ({ className }: { className?: string }) => (
    <svg viewBox="0 0 40 40" className={cn(base, className)} {...sw}>
      <path d="M7 30V10a8 8 0 0 1 8-8h10a8 8 0 0 1 8 8v20" />
      <path d="M4 30h32v5H4z" />
      <path d="M10 30v-6h20v6" />
      <path d="M14 24v-3h12v3" />
    </svg>
  ),
  mandir: ({ className }: { className?: string }) => (
    <svg viewBox="0 0 40 40" className={cn(base, className)} {...sw}>
      <path d="M9 36V16a11 11 0 0 1 22 0v20" />
      <circle cx="20" cy="20" r="5" />
      <circle cx="20" cy="20" r="2" />
      <path d="M13 31h14M11 36h18" />
      <path d="M20 2v3" />
    </svg>
  ),
  planning: ({ className }: { className?: string }) => (
    <svg viewBox="0 0 40 40" className={cn(base, className)} {...sw}>
      <path d="M20 4l14 8v16l-14 8-14-8V12z" />
      <path d="M6 12l14 8 14-8M20 20v16" />
      <path d="M13 8l14 8" strokeDasharray="1.5 2.5" />
    </svg>
  ),
};
