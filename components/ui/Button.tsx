import { ButtonHTMLAttributes, AnchorHTMLAttributes } from "react";

type ButtonVariant = "filled" | "outlined" | "text" | "whatsapp";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonBaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
}

type ButtonAsButton = ButtonBaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { as?: "button" };

type ButtonAsAnchor = ButtonBaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { as: "a" };

type ButtonProps = ButtonAsButton | ButtonAsAnchor;

const variantClasses: Record<ButtonVariant, string> = {
  filled: "bg-primary text-on-primary hover:bg-primary/90 shadow-md",
  outlined:
    "border-2 border-secondary text-secondary hover:bg-secondary/5",
  text: "text-primary hover:bg-primary/5",
  whatsapp:
    "bg-white border-2 text-[#5D4037] border-[#5D4037] hover:bg-[#5D4037]/5 shadow-sm",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-headline-md",
};

export default function Button({
  variant = "filled",
  size = "md",
  className = "",
  children,
  as,
  ...props
}: ButtonProps) {
  const classes = `
    inline-flex items-center justify-center gap-2
    rounded-full font-semibold
    active:scale-95 transition-all
    ${variantClasses[variant]}
    ${sizeClasses[size]}
    ${className}
  `;

  if (as === "a") {
    return (
      <a className={classes} {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}
