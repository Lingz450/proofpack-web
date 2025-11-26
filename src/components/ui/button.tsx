import * as React from "react";
import { clsx } from "clsx";

const baseClasses =
  "inline-flex items-center justify-center font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";

const variants = {
  default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
  outline: "border border-border/60 text-foreground hover:bg-secondary/40 bg-transparent",
  ghost: "text-foreground hover:bg-secondary/40",
};

const sizes = {
  default: "h-10 rounded-full px-4 py-2 text-sm",
  sm: "h-9 rounded-full px-3 text-sm",
  lg: "h-12 rounded-full px-6 text-base",
};

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", asChild, children, ...props }, ref) => {
    const classes = clsx(baseClasses, variants[variant], sizes[size], className);

    if (asChild && React.isValidElement(children)) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return React.cloneElement(children as any, {
        className: clsx(classes, (children.props as any).className),
      });
    }

    return (
      <button className={classes} ref={ref} {...props}>
        {children}
      </button>
    );
  },
);

Button.displayName = "Button";
