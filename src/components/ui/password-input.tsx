import * as React from "react";
import { cn } from "@/lib/utils";

// ─── Strength calculation ──────────────────────────────────────────────────

type StrengthLevel = 0 | 1 | 2 | 3 | 4;

interface StrengthResult {
  level: StrengthLevel;
  label: string;
}

function calcStrength(password: string): StrengthResult {
  if (!password) return { level: 0, label: "" };

  let score = 0;

  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  // Map score → 4-tier level
  if (score <= 1) return { level: 1, label: "WEAK" };
  if (score === 2) return { level: 2, label: "FAIR" };
  if (score === 3) return { level: 3, label: "MEDIUM" };
  return { level: 4, label: "STRONG" };
}

// ─── Segment colours ───────────────────────────────────────────────────────

const segmentColors: Record<number, string> = {
  1: "#ef4444", // red   – WEAK
  2: "#f97316", // orange – FAIR
  3: "#facc15", // yellow – MEDIUM  (matches primary)
  4: "#22c55e", // green  – STRONG
};

// ─── Eye icons (inline SVG, no extra dep) ─────────────────────────────────

const EyeOpenIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const EyeOffIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
    <line x1="1" y1="1" x2="23" y2="23" />
  </svg>
);

// ─── Component ─────────────────────────────────────────────────────────────

interface PasswordInputProps
  extends Omit<React.ComponentProps<"input">, "type"> {
  /** Show the strength bar below the input. Default: false */
  showStrength?: boolean;
}

const PasswordInput = React.forwardRef<HTMLInputElement, PasswordInputProps>(
  ({ className, showStrength = false, value, onChange, ...props }, ref) => {
    const [visible, setVisible] = React.useState(false);
    const [internalValue, setInternalValue] = React.useState(
      (value as string) ?? ""
    );

    // Keep internal value in sync when controlled
    React.useEffect(() => {
      if (value !== undefined) setInternalValue(value as string);
    }, [value]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const val = e.target.value.slice(0, 50);
      if (val !== e.target.value) {
        const nativeSetter = Object.getOwnPropertyDescriptor(
          HTMLInputElement.prototype,
          "value"
        )?.set;
        nativeSetter?.call(e.target, val);
      }
      setInternalValue(e.target.value);
      onChange?.(e);
    };

    const strength = showStrength ? calcStrength(internalValue) : null;
    const activeColor =
      strength && strength.level > 0 ? segmentColors[strength.level] : "#facc15";

    return (
      <div className="w-full flex flex-col gap-2">
        {/* Input wrapper */}
        <div className="relative flex items-center w-full">
          <input
            {...props}
            ref={ref}
            type={visible ? "text" : "password"}
            value={value !== undefined ? value : internalValue}
            onChange={handleChange}
            data-slot="input"
            className={cn(
              "h-10 w-full min-w-0 rounded-3xl border-2 border-zinc-700 bg-zinc-900/50 px-3 py-1 pr-10",
              "text-base transition-all placeholder:text-muted-foreground",
              "focus-visible:border-zinc-400 outline-none",
              "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
              "aria-invalid:border-destructive dark:aria-invalid:border-destructive",
              "data-[valid=true]:border-emerald-600",
              "md:text-sm",
              className
            )}
          />

          {/* Eye toggle button */}
          <button
            type="button"
            aria-label={visible ? "Hide password" : "Show password"}
            onClick={() => setVisible((v) => !v)}
            className={cn(
              "absolute right-3 top-1/2 -translate-y-1/2",
              "text-zinc-500 hover:text-zinc-300 transition-colors duration-200",
              "focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 rounded"
            )}
            tabIndex={-1}
          >
            {visible ? <EyeOffIcon /> : <EyeOpenIcon />}
          </button>
        </div>

        {/* Strength meter */}
        {showStrength && (
          <div className="flex flex-col gap-1.5">
            {/* Segments */}
            <div className="flex gap-1.5">
              {[1, 2, 3, 4].map((seg) => {
                const isActive = strength!.level >= seg;
                return (
                  <div
                    key={seg}
                    className="h-1 flex-1 rounded-full transition-all duration-400"
                    style={{
                      backgroundColor: isActive ? activeColor : "rgba(255,255,255,0.12)",
                      boxShadow:
                        isActive
                          ? `0 0 6px 1px ${activeColor}55`
                          : "none",
                    }}
                  />
                );
              })}
            </div>

            {/* Label */}
            {strength!.level > 0 && (
              <p
                className="text-xs font-bold tracking-widest uppercase transition-all duration-300"
                style={{ color: activeColor }}
              >
                STRENGTH: {strength!.label}
              </p>
            )}
          </div>
        )}
      </div>
    );
  }
);

PasswordInput.displayName = "PasswordInput";

export { PasswordInput };
