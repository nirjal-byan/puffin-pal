import Image from "next/image";

interface IProps {
  title: string;
  items: string[];
  icon: string;
  logo?: string;
  className?: string;
}

const ComparisonCard: React.FC<IProps> = (props) => {
  const { title, items, icon, logo, className = "" } = props;

  return (
    <div
      className={`flex h-full flex-col gap-2 rounded-3xl border p-8 shadow-card transition-shadow duration-300 hover:shadow-float ${className}`}
    >
      <div className="flex min-h-10 items-center gap-3">
        {logo && (
          <div className="size-10 shrink-0">
            <Image src={logo} alt="" width={39} height={37} />
          </div>
        )}
        <h3 className="text-heading-m">{title}</h3>
      </div>
      <ul className="flex flex-col gap-2">
        {items.map((item) => (
          <li key={item} className="flex items-center gap-3 border-t border-border py-3">
            <Image src={icon} alt="" width={18} height={18} />
            <span className="text-body-m">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ComparisonCard;
