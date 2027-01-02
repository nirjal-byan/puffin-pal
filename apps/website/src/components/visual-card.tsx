import PopIn from "./pop-in";

interface IProps {
  title: string;
  description: string;
  visualClassName: string;
  className: string;
  children: React.ReactNode;
  as?: "div" | "li";
  placementClassName?: string;
  delay?: number;
}

const VisualCard: React.FC<IProps> = (props) => {
  const {
    title,
    description,
    visualClassName,
    className,
    children,
    as,
    placementClassName,
    delay,
  } = props;

  return (
    <PopIn as={as} className={placementClassName} delay={delay} isCard>
      <div
        className={`flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-linear-to-b via-55% to-white shadow-card transition-shadow duration-300 hover:shadow-float ${className}`}
      >
        <div aria-hidden="true" className={`relative mx-auto w-77.5 shrink-0 ${visualClassName}`}>
          {children}
        </div>
        <div className="flex flex-col gap-2 px-7 pt-2 pb-7">
          <h3 className="text-heading-m">{title}</h3>
          <p className="text-body-m text-text-secondary">{description}</p>
        </div>
      </div>
    </PopIn>
  );
};

export default VisualCard;
