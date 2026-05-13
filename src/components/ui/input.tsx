import * as React from "react";
import { cn } from "@/lib/utils";

interface InputProps extends React.ComponentProps<"input"> {
  maxLength?: number;
}

function Input({ className, type, maxLength, onChange, ...props }: InputProps) {

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value;

  

    if (maxLength !== undefined && val.length > maxLength) {
      val = val.slice(0, maxLength);
    }

    if (val !== e.target.value) {
      const nativeSetter = Object.getOwnPropertyDescriptor(
        HTMLInputElement.prototype,
        "value"
      )?.set;
      nativeSetter?.call(e.target, val);
    }

    onChange?.(e);
  };

  return (
    <input
      type={type}
      data-slot="input"
      maxLength={maxLength}
      onChange={handleChange}
      className={cn(
        "h-10 w-full min-w-0 rounded-3xl border-2 border-zinc-700 bg-zinc-900/50 px-3 py-1 text-base transition-all file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:border-zinc-400 outline-none disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive md:text-sm dark:aria-invalid:border-destructive data-[valid=true]:border-emerald-600",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
export type { InputProps };
