interface IProps {
  label: React.ReactNode;
  value: string;
}

const StatCard: React.FC<IProps> = (props) => {
  const { label, value } = props;

  return (
    <div className="flex min-w-0 flex-col gap-2 rounded-md border border-border bg-surface p-4">
      <p className="truncate text-body-s text-text-secondary">{label}</p>
      <p className="text-heading-m">{value}</p>
    </div>
  );
};

export default StatCard;
