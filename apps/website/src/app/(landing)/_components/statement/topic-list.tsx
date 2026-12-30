interface ITopic {
  label: string;
  className?: string;
  isActive?: boolean;
}

interface IProps {
  topics: ITopic[];
  side: "left" | "right";
}

const TopicList: React.FC<IProps> = (props) => {
  const { topics, side } = props;

  return (
    <ul
      aria-hidden="true"
      className={`absolute top-57.5 hidden flex-col gap-4.5 text-body-m min-[1360px]:flex ${
        side === "left" ? "left-24 items-start" : "right-24 items-end"
      }`}
    >
      {topics.map((topic) => (
        <li
          key={topic.label}
          className={
            topic.isActive
              ? `flex gap-2 font-semibold text-text ${side === "right" ? "flex-row-reverse" : ""}`
              : `text-text-secondary ${topic.className}`
          }
        >
          {topic.isActive && <span>{side === "left" ? "▸" : "◂"}</span>}
          {topic.label}
        </li>
      ))}
    </ul>
  );
};

export default TopicList;
