import { HIDDEN_NOTES, NOTE } from "@/constants/statement";

import NoteContent from "./note-content";

const StackedNote: React.FC = () => {
  return (
    <div tabIndex={0} className="group flex cursor-pointer flex-col items-center outline-none">
      <div className="flex justify-center rounded-2xl group-hover:justify-start group-focus:justify-start border border-border bg-surface shadow-float transition-all duration-500 group-hover:w-76 group-focus:w-76">
        <NoteContent {...NOTE} />
      </div>
      {HIDDEN_NOTES.map((note) => (
        <div
          key={note.title}
          className={`flex h-2.5 overflow-hidden rounded-b-[14px] border border-border bg-surface transition-all duration-500 group-hover:mt-2 group-hover:h-17 group-hover:w-76 group-hover:rounded-2xl group-hover:opacity-100 group-hover:shadow-float group-focus:mt-2 group-focus:h-17 group-focus:w-76 group-focus:rounded-2xl group-focus:opacity-100 group-focus:shadow-float motion-reduce:transition-none ${note.collapsed}`}
        >
          <div className="opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus:opacity-100">
            <NoteContent {...note} />
          </div>
        </div>
      ))}
    </div>
  );
};

export default StackedNote;
