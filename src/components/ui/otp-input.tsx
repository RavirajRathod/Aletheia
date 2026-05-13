import * as React from "react";
import { cn } from "@/lib/utils";

// ─── Types ─────────────────────────────────────────────────────────────────

interface OtpInputProps {
  /** Number of OTP digits. Default: 6 */
  length?: number;
  onChange?: (otp: string) => void;
  onComplete?: (otp: string) => void;
  value?: string;
  disabled?: boolean;
  className?: string;
  error?: boolean;
  success?: boolean;
}

// ─── Component ─────────────────────────────────────────────────────────────

const OtpInput = React.forwardRef<HTMLDivElement, OtpInputProps>(
  (
    {
      length = 6,
      onChange,
      onComplete,
      value = "",
      disabled = false,
      className,
      error = false,
      success = false,
    },
    ref
  ) => {
    // Internal slots array
    const [slots, setSlots] = React.useState<string[]>(() => {
      const arr = Array(length).fill("");
      if (value) {
        value
          .slice(0, length)
          .split("")
          .forEach((ch, i) => {
            arr[i] = ch;
          });
      }
      return arr;
    });

    // Keep slots in sync when controlled value changes externally
    React.useEffect(() => {
      const arr = Array(length).fill("");
      if (value) {
        value
          .slice(0, length)
          .split("")
          .forEach((ch, i) => {
            arr[i] = ch;
          });
      }
      setSlots(arr);
    }, [value, length]);

    const inputRefs = React.useRef<(HTMLInputElement | null)[]>([]);

    const focusSlot = (index: number) => {
      const el = inputRefs.current[index];
      if (el) {
        el.focus();
        el.select();
      }
    };

    const updateSlots = (newSlots: string[]) => {
      setSlots(newSlots);
      const otp = newSlots.join("");
      onChange?.(otp);
      if (otp.length === length && !newSlots.includes("")) {
        onComplete?.(otp);
      }
    };

    const handleKeyDown = (
      e: React.KeyboardEvent<HTMLInputElement>,
      index: number
    ) => {
      if (e.key === "Backspace") {
        e.preventDefault();
        const newSlots = [...slots];
        if (newSlots[index]) {
          // Clear current slot
          newSlots[index] = "";
          updateSlots(newSlots);
        } else if (index > 0) {
          // Move back and clear previous
          newSlots[index - 1] = "";
          updateSlots(newSlots);
          focusSlot(index - 1);
        }
      } else if (e.key === "ArrowLeft" && index > 0) {
        focusSlot(index - 1);
      } else if (e.key === "ArrowRight" && index < length - 1) {
        focusSlot(index + 1);
      }
    };

    const handleChange = (
      e: React.ChangeEvent<HTMLInputElement>,
      index: number
    ) => {
      const raw = e.target.value.replace(/\D/g, ""); // digits only
      if (!raw) return;

      // Handle paste of multiple digits
      if (raw.length > 1) {
        const newSlots = [...slots];
        raw.slice(0, length - index).split("").forEach((ch, i) => {
          newSlots[index + i] = ch;
        });
        updateSlots(newSlots);
        const nextFocus = Math.min(index + raw.length, length - 1);
        focusSlot(nextFocus);
        return;
      }

      const newSlots = [...slots];
      newSlots[index] = raw[0];
      updateSlots(newSlots);
      if (index < length - 1) focusSlot(index + 1);
    };

    const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
      e.preventDefault();
      const pasted = e.clipboardData.getData("text").replace(/\D/g, "");
      if (!pasted) return;
      const newSlots = Array(length).fill("");
      pasted.slice(0, length).split("").forEach((ch, i) => {
        newSlots[i] = ch;
      });
      updateSlots(newSlots);
      const nextFocus = Math.min(pasted.length, length - 1);
      focusSlot(nextFocus);
    };

    const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
      e.target.select();
    };

    return (
      <div
        ref={ref}
        role="group"
        aria-label="OTP Input"
        className={cn("grid grid-cols-3 sm:flex sm:flex-nowrap items-center justify-center gap-2 sm:gap-3", className)}
      >
        {slots.map((slot, index) => (
          <input
            key={index}
            ref={(el) => { inputRefs.current[index] = el; }}
            id={`otp-slot-${index}`}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={slot}
            disabled={disabled}
            onChange={(e) => handleChange(e, index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            onPaste={handlePaste}
            onFocus={handleFocus}
            autoComplete="one-time-code"
            className={cn(
              // sizing — smaller on mobile, bigger on sm+
              "w-10 h-12 sm:w-12 sm:h-14 md:w-14 md:h-16",
              "rounded-xl border-2 bg-zinc-900/60",
              "text-center text-xl sm:text-2xl font-bold text-white",
              "transition-all duration-200 outline-none",
              "caret-transparent select-none",
              "border-zinc-700",
              slot && !error && !success && "border-zinc-500",
              "focus:border-primary focus:bg-zinc-800/80 focus:shadow-[0_0_0_3px] focus:shadow-primary/20",
              success && "border-emerald-500 bg-emerald-950/30 shadow-[0_0_0_3px] shadow-emerald-500/20 focus:border-emerald-500 focus:shadow-emerald-500/20",
              error && "border-red-500 focus:border-red-500 focus:shadow-red-500/20",
              "disabled:opacity-40 disabled:cursor-not-allowed",
            )}
          />
        ))}
      </div>
    );
  }
);

OtpInput.displayName = "OtpInput";

export { OtpInput };
export type { OtpInputProps };
