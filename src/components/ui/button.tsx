import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D5EF8] disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        cta: "bg-[#FF6B2C] text-[#070F24] hover:bg-[#FF7F47] shadow-[0_10px_30px_-10px_rgba(255,107,44,0.65)] hover:shadow-[0_14px_34px_-10px_rgba(255,107,44,0.8)] hover:-translate-y-0.5 active:translate-y-0",
        violet:
          "bg-[#4F2FDA] text-white hover:bg-[#4224C4] shadow-[0_10px_28px_-10px_rgba(79,47,218,0.6)] hover:-translate-y-0.5 active:translate-y-0",
        dark: "bg-[#070F24] text-white hover:bg-[#101A38] hover:-translate-y-0.5 active:translate-y-0",
        outlineDark:
          "border border-white/20 bg-white/[0.04] text-white hover:bg-white/[0.1] hover:border-white/35 backdrop-blur-sm",
        outlineLight:
          "border border-[#D5DAE8] bg-white text-[#0B102D] hover:border-[#4F2FDA]/50 hover:bg-[#F7F8FA]",
        ghost: "text-[#0B102D] hover:bg-[#F1F3F9]",
        ghostDark: "text-white/85 hover:text-white hover:bg-white/10",
      },
      size: {
        default: "h-11 px-5 py-2.5",
        sm: "h-9 px-4 text-[13px]",
        lg: "h-12 px-7 text-[15px]",
        xl: "h-14 px-8 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "cta",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
