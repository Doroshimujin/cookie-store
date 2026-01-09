import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: any[]) {
  return twMerge(clsx(inputs));
}

export function Button(props: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "solid" | "outline" }) {
  const { className, variant = "solid", ...rest } = props;
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium transition active:scale-[0.99]",
        variant === "solid"
          ? "bg-black text-white hover:bg-black/90"
          : "border border-black/15 bg-white hover:bg-black/5",
        className
      )}
      {...rest}
    />
  );
}
