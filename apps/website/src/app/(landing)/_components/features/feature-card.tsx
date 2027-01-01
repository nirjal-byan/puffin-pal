interface IProps {
  area: string;
  areaClassName: string;
  title: string;
  description: string;
  children: React.ReactNode;
}

const FeatureCard: React.FC<IProps> = (props) => {
  const { area, areaClassName, title, description, children } = props;

  return (
    <article className="flex h-full flex-col gap-4 rounded-3xl border border-border bg-[linear-gradient(132deg,#ffffff_8%,#fcfdff_46%,#ecf2ff_92%)] p-4 shadow-card transition-shadow duration-300 hover:shadow-float lg:min-h-108">
      {children}
      <div className="flex flex-col gap-2 p-2">
        <p className={`text-label-s ${areaClassName}`}>{area}</p>
        <h3 className="text-heading-m">{title}</h3>
        <p className="text-body-m text-text-secondary">{description}</p>
      </div>
    </article>
  );
};

export default FeatureCard;
