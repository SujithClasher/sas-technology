import * as React from "react";
import { cn } from "@/lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, type, ...props }, ref) => (
    <input
      type={type}
      ref={ref}
      className={cn(
        "flex h-12 w-full rounded-[14px] border border-[#D8DDE9] bg-white px-4 text-[15px] text-[#0B102D] placeholder:text-[#6B7487] transition-colors focus:border-[#4F2FDA] focus:outline-none focus:ring-4 focus:ring-[#4F2FDA]/12 disabled:cursor-not-allowed disabled:opacity-60",
        className
      )}
      {...props}
    />
  )
);
Input.displayName = "Input";

const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      "flex min-h-[120px] w-full resize-y rounded-[14px] border border-[#D8DDE9] bg-white px-4 py-3 text-[15px] text-[#0B102D] placeholder:text-[#6B7487] transition-colors focus:border-[#4F2FDA] focus:outline-none focus:ring-4 focus:ring-[#4F2FDA]/12 disabled:cursor-not-allowed disabled:opacity-60",
      className
    )}
    {...props}
  />
));
Textarea.displayName = "Textarea";

const Label = React.forwardRef<HTMLLabelElement, React.LabelHTMLAttributes<HTMLLabelElement>>(
  ({ className, ...props }, ref) => (
    <label
      ref={ref}
      className={cn("text-[13px] font-semibold text-[#0B102D]", className)}
      {...props}
    />
  )
);
Label.displayName = "Label";

export { Input, Textarea, Label };
