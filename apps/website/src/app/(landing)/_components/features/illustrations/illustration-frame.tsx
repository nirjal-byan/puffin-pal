interface IProps {
  children: React.ReactNode;
  className: string;
}

const IllustrationFrame: React.FC<IProps> = (props) => {
  const { children, className } = props;

  return (
    <div
      aria-hidden="true"
      className={`flex h-58 shrink-0 flex-col justify-center gap-2 overflow-hidden rounded-lg bg-linear-to-b to-[#fbfcfe] p-6 ${className}`}
    >
      {children}
    </div>
  );
};

export default IllustrationFrame;
