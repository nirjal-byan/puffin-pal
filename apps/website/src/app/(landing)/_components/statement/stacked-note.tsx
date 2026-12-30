import Image from "next/image";

const StackedNote: React.FC = () => {
  return (
    <div className="flex flex-col items-center">
      <div className="flex items-center gap-3 rounded-2xl border border-border bg-surface px-4 py-3 drop-shadow-[0px_10px_14px_#0f172914]">
        <Image src="/svgs/statement/repeat.svg" alt="" width={22} height={22} />
        <div className="flex flex-col gap-0.5">
          <p className="text-label-m">Enter it once</p>
          <p className="text-body-s text-text-secondary">It shows up in your reports.</p>
        </div>
      </div>
      <div className="h-2.5 w-55.25 rounded-b-[14px] border border-border bg-surface opacity-80" />
      <div className="h-2.5 w-47.25 rounded-b-[14px] border border-border bg-surface opacity-45" />
    </div>
  );
};

export default StackedNote;
