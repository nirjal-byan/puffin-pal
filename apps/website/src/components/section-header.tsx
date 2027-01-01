import PopIn from "./pop-in";

interface IProps {
  title: string;
  description?: string;
  className?: string;
}

const SectionHeader: React.FC<IProps> = (props) => {
  const { title, description, className = "" } = props;

  return (
    <PopIn>
      <div
        className={`mx-auto flex max-w-header flex-col items-center gap-4 text-center ${className}`}
      >
        <h2 className="text-heading-l lg:text-display-l">{title}</h2>
        {description && (
          <p className="text-body-m text-text-secondary lg:text-body-l">{description}</p>
        )}
      </div>
    </PopIn>
  );
};

export default SectionHeader;
