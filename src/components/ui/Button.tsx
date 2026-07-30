import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-xl font-bold transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:opacity-50 disabled:pointer-events-none hover:-translate-y-1 hover:shadow-lg duration-200",
          {
            "bg-accent text-white shadow-xl shadow-accent/20 hover:bg-accent/80 hover:shadow-accent/40": variant === "primary",
            "bg-primary text-white shadow-lg shadow-neutral-200 hover:bg-primary/80 dark:hover:bg-primary/90": variant === "secondary",
            "border border-neutral-200 bg-transparent hover:border-neutral-300 hover:bg-neutral-50 dark:border-neutral-700 dark:hover:bg-neutral-800": variant === "outline",
            "bg-transparent hover:bg-neutral-100 text-neutral-600 hover:text-primary": variant === "ghost",
            "h-9 px-5 text-sm": size === "sm",
            "h-12 px-6 text-base": size === "md",
            "h-14 px-8 text-lg": size === "lg",
          },
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
