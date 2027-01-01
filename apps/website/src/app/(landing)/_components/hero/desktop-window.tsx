import { ChevronLeft, ChevronRight, Lock, Plus } from "lucide-react";

interface IProps {
  children: React.ReactNode;
}

const DesktopWindow: React.FC<IProps> = (props) => {
  const { children } = props;

  return (
    <div className="mx-4 mt-3 overflow-hidden rounded-t-[10px] border border-b-0 border-border bg-surface shadow-float">
      <div
        aria-hidden="true"
        className="flex h-9 items-center gap-4 border-b border-border bg-subtle px-3 text-text-muted"
      >
        <div className="flex gap-2">
          <span className="size-3 rounded-full bg-[#ff5f57]" />
          <span className="size-3 rounded-full bg-[#febc2e]" />
          <span className="size-3 rounded-full bg-[#28c840]" />
        </div>
        <div className="flex gap-1">
          <ChevronLeft size={16} />
          <ChevronRight size={16} />
        </div>
        <div className="mx-auto flex h-6 w-2/5 items-center justify-center gap-1.5 rounded-md bg-surface text-[11px] text-text-secondary">
          <Lock size={10} />
          PuffinPal · Overview
        </div>
        <Plus size={16} />
      </div>
      {children}
    </div>
  );
};

export default DesktopWindow;
