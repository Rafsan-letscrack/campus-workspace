import { cn } from "@/lib/utils";

export function Label({ className, htmlFor, ...props }) {
  return (
    <label
      htmlFor={htmlFor}
      className={cn("block text-sm font-medium text-slate-700", className)}
      {...props}
    />
  );
}
