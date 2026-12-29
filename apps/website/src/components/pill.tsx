export type PillColor = "blue" | "coral" | "sun" | "mint" | "grape";

interface IProps {
  children: React.ReactNode;
  color?: PillColor;
}

const colorClasses: Record<PillColor, string> = {
  blue: "bg-primary-soft text-primary-text",
  coral: "bg-coral-soft text-coral-text",
  sun: "bg-sun-soft text-sun-text",
  mint: "bg-mint-soft text-mint-text",
  grape: "bg-grape-soft text-grape-text",
};

const Pill: React.FC<IProps> = (props) => {
  const { children, color = "blue" } = props;

  return (
    <span
      className={`inline-flex rounded-full px-4 py-2 text-label-s whitespace-nowrap ${colorClasses[color]}`}
    >
      {children}
    </span>
  );
};

export default Pill;
