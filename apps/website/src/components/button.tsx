import Image from "next/image";
import Link from "next/link";

type Variant = "primary" | "secondary" | "dark" | "glow";
type Size = "md" | "lg";

type IProps = {
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  showArrow?: boolean;
  className?: string;
} & (
  | { href: string }
  | ({ href?: never } & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className">)
);

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-primary text-text-inverse shadow-button hover:shadow-button-hover hover:brightness-95",
  secondary: "border border-border bg-surface text-text shadow-card hover:bg-subtle",
  dark: "bg-inverse text-text-inverse shadow-card hover:opacity-90",
  glow: "relative isolate overflow-hidden bg-primary text-text-inverse shadow-button ring-2 ring-transparent ring-inset hover:bg-navy hover:ring-border-primary/40 focus-visible:bg-navy",
};

const sizeClasses: Record<Size, string> = {
  md: "px-6 py-3",
  lg: "px-8 py-4",
};

const Button: React.FC<IProps> = (props) => {
  const {
    children,
    variant = "primary",
    size = "md",
    showArrow = true,
    className = "",
    ...rest
  } = props;

  const classes = `group inline-flex cursor-pointer items-center justify-center gap-2 rounded-full text-label-l whitespace-nowrap transition duration-200 motion-safe:hover:scale-105 motion-safe:active:scale-100 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  const content = (
    <>
      {variant === "glow" && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          <span className="absolute -top-2 -left-7 size-13 rounded-full bg-radial from-border-primary via-primary to-transparent to-70% blur-sm motion-safe:group-hover:animate-glow-left" />
          <span className="absolute -right-6 -bottom-7 h-12 w-22 rounded-full bg-radial from-primary-soft via-primary to-transparent to-70% blur-sm motion-safe:group-hover:animate-glow-right" />
          <span className="absolute -bottom-9 left-1/3 h-11 w-14 rounded-full bg-radial from-primary via-primary-text to-transparent to-70% opacity-60 blur-sm motion-safe:group-hover:animate-glow-middle" />
        </span>
      )}
      {children}
      {showArrow && (
        <Image
          src={variant === "secondary" ? "/svgs/arrow-dark.svg" : "/svgs/arrow-light.svg"}
          alt=""
          width={18}
          height={18}
          className="transition duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
        />
      )}
    </>
  );

  if (rest.href !== undefined) {
    return (
      <Link href={rest.href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" className={classes} {...rest}>
      {content}
    </button>
  );
};

export default Button;
