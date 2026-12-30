const ROW_HEIGHT = 42;
const ROW_SECONDS = 3;

interface IProps {
  topics: string[];
  side: "left" | "right";
}

const TopicList: React.FC<IProps> = (props) => {
  const { topics, side } = props;

  const isLeft = side === "left";

  return (
    <div
      aria-hidden="true"
      className={`absolute top-57.5 hidden h-73.5 w-32 text-body-m min-[1360px]:block ${
        isLeft ? "left-24" : "right-24 text-right"
      }`}
    >
      <span className={`absolute top-31.5 text-text ${isLeft ? "-left-5" : "-right-5"}`}>
        {isLeft ? "▸" : "◂"}
      </span>
      <ul>
        {topics.map((topic, index) => {
          const offset = isLeft ? index + 0.5 : topics.length - index - 0.5;

          return (
            <li
              key={topic}
              className="absolute inset-x-0 top-0 text-text-secondary opacity-40 motion-safe:animate-flow"
              style={{
                transform: `translateY(${index * ROW_HEIGHT}px)`,
                animationDelay: `-${offset * ROW_SECONDS}s`,
                animationDirection: isLeft ? "normal" : "reverse",
              }}
            >
              {topic}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default TopicList;
