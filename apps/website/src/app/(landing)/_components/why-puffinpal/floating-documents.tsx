import { FLOATING_DOCUMENTS } from "@/constants/why-puffinpal";

const FloatingDocuments: React.FC = () => {
  return (
    <div aria-hidden="true" className="hidden xl:block">
      {FLOATING_DOCUMENTS.map((item) => (
        <div
          key={item.tag}
          className={`absolute h-25 w-19.5 rounded-[13px] border border-border bg-surface drop-shadow-[0px_11px_15px_#0f172914] motion-safe:animate-float ${item.position}`}
        >
          <span className="absolute top-3.5 left-3 h-1.5 w-8 rounded-full bg-subtle" />
          <span className="absolute top-7 left-3 h-1.5 w-13 rounded-full bg-subtle" />
          <span className="absolute top-10.5 left-3 h-1.5 w-11 rounded-full bg-subtle" />
          <span
            className={`absolute top-16.5 left-1/2 -translate-x-1/2 rounded-md px-2 py-0.75 text-[11px] font-semibold ${item.tagClassName}`}
          >
            {item.tag}
          </span>
        </div>
      ))}
    </div>
  );
};

export default FloatingDocuments;
