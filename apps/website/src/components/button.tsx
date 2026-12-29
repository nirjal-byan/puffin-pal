import Image from "next/image";
import Link from "next/link";

type Variant = "primary" | "secondary" | "dark";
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

  const classes = `group inline-flex cursor-pointer items-center justify-center gap-2 rounded-full text-label-l whitespace-nowrap transition duration-200 motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  const content = (
    <>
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
