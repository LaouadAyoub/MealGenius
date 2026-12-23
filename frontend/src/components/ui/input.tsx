import { LucideIcon } from "lucide-react";
import * as React from "react";
import { cn } from "~/lib/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  startIcon?: LucideIcon;
  endIcon?: LucideIcon;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, startIcon, endIcon, ...props }, ref) => {
    const StartIcon = startIcon;
    const EndIcon = endIcon;

    return (
      <div className="relative w-full">
        {StartIcon && (
          <div className="absolute left-7 top-1/2 -translate-y-1/2">
            <StartIcon className="size-6 text-black" />
          </div>
        )}
        <input
          type={type}
          className={cn(
            "flex w-full rounded-2xl border border-input bg-transparent px-4 py-5 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
            {
              "pl-16": startIcon,
              "pr-16": endIcon,
            },
            className,
          )}
          ref={ref}
          {...props}
        />
        {EndIcon && (
          <div className="absolute right-7 top-1/2 -translate-y-1/2">
            <EndIcon className="size-6 text-black" />
          </div>
        )}
      </div>
    );
  },
);
Input.displayName = "Input";

export { Input };
