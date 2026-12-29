import Image from "next/image";

interface IProps {
  title: string;
  description: string;
  icon: string;
  className?: string;
}

const FloatingChip: React.FC<IProps> = (props) => {
  const { title, description, icon, className = "" } = props;

  return (
    <div
      className={`group flex items-center gap-3 rounded-lg border border-border bg-surface px-4 py-3 shadow-float transition motion-safe:hover:-translate-y-1 ${className}`}
    >
      <Image
        src={icon}
        alt=""
        width={32}
        height={32}
        className="transition motion-safe:group-hover:scale-110 motion-safe:group-hover:-rotate-6"
      />
      <div className="flex flex-col gap-1 whitespace-nowrap">
        <p className="text-label-m">{title}</p>
        <p className="text-body-s text-text-secondary">{description}</p>
      </div>
    </div>
  );
};

export default FloatingChip;
