import type { LucideIcon } from "lucide-react";

interface IProps {
  title: string;
  description: string;
  icon: LucideIcon;
}

const NoteContent: React.FC<IProps> = (props) => {
  const { title, description, icon: Icon } = props;

  return (
    <div className="flex items-center gap-3 px-4 py-3 whitespace-nowrap">
      <Icon aria-hidden="true" className="size-5.5 shrink-0 text-primary-text" />
      <div className="flex flex-col gap-0.5">
        <p className="text-label-m">{title}</p>
        <p className="text-body-s text-text-secondary">{description}</p>
      </div>
    </div>
  );
};

export default NoteContent;
