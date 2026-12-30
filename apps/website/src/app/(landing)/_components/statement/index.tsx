import Image from "next/image";

import { MONEY_TOPICS, PEOPLE_TOPICS } from "@/constants/statement";

import JugglingPuffin from "./juggling-puffin";
import StackedNote from "./stacked-note";
import TopicList from "./topic-list";

const Statement: React.FC = () => {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="relative mx-auto flex max-w-360 flex-col items-center gap-6 px-6 py-16 lg:gap-7 lg:py-24">
        <Image
          src="/svgs/statement/glow-blue.svg"
          alt=""
          width={720}
          height={620}
          className="absolute top-0 left-0 -z-10 h-105 w-full lg:top-15 lg:h-155 lg:w-1/2"
        />
        <Image
          src="/svgs/statement/glow-sun.svg"
          alt=""
          width={720}
          height={620}
          className="absolute top-82.5 left-0 -z-10 h-105 w-full lg:top-30 lg:left-1/2 lg:h-155 lg:w-1/2"
        />
        <TopicList topics={MONEY_TOPICS} side="left" />
        <TopicList topics={PEOPLE_TOPICS} side="right" />
        <JugglingPuffin />
        <p className="max-w-230 text-center text-pretty text-heading-m lg:text-heading-l">
          Small teams often invoice in one tool, track expenses in spreadsheets, run payroll
          somewhere else and approve leave over email.{" "}
          <span className="text-primary-text">PuffinPal</span> connects the dots,{" "}
          <span className="text-text-muted">
            so records are entered once, approvals are easy to trace and you can see cash coming in
            and going out.
          </span>
        </p>
        <StackedNote />
      </div>
    </section>
  );
};

export default Statement;
