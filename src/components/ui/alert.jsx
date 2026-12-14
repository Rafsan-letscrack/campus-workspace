import { cn } from "@/lib/utils";

const ALERT_VARIANTS = {
  info: "border-sky-200 bg-sky-50 text-sky-900",
  success: "border-emerald-200 bg-emerald-50 text-emerald-900",
  warning: "border-amber-200 bg-amber-50 text-amber-950",
  error: "border-rose-200 bg-rose-50 text-rose-900",
};

export function Alert({ className, variant = "info", ...props }) {
  return (
    <div
      role="alert"
      className={cn(
        "rounded-lg border p-3.5 text-sm leading-relaxed",
        ALERT_VARIANTS[variant] || ALERT_VARIANTS.info,
        className
      )}
      {...props}
    />
  );
}
