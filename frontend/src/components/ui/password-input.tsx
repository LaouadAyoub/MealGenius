import { LucideIcon } from "lucide-react";
import * as React from "react";
import { cn } from "~/lib/utils";
import { Icons } from "./icons";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  startIcon?: LucideIcon;
}

const PasswordInput = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, startIcon, ...props }, ref) => {
    const [show, setShow] = React.useState(false);
    const StartIcon = startIcon;
    return (
      <div className="relative w-full">
        {StartIcon && (
          <div className="absolute left-7 top-1/2 -translate-y-1/2">
            <StartIcon className="size-6 text-black" />
          </div>
        )}
        <input
          autoComplete="off"
          type={!show ? "password" : "text"}
          className={cn(
            "flex w-full rounded-2xl border border-input bg-transparent px-4 py-5 pr-16 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
            {
              "pl-16": startIcon,
            },
            className,
          )}
          ref={ref}
          {...props}
        />
        <button
          onClick={() => setShow((prev) => !prev)}
          className="absolute right-7 top-1/2 -translate-y-1/2"
          type="button"
        >
          {show ? (
            <Icons.eyeOff className="size-6 text-black" />
          ) : (
            <Icons.eye className="size-6 text-black" />
          )}
        </button>
      </div>
    );
  },
);
PasswordInput.displayName = "PasswordInput";

export { PasswordInput };
