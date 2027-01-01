interface IProps {
  children: React.ReactNode;
}

const MacbookFrame: React.FC<IProps> = (props) => {
  const { children } = props;

  return (
    <div className="hidden w-full max-w-270 flex-col items-center drop-shadow-[0px_24px_32px_#0a1e5226] lg:flex">
      <div className="w-[89%] rounded-t-3xl rounded-b-sm border-2 border-[#aab2c0] bg-inverse px-2.5 pb-2.5">
        <div className="flex h-5 items-center justify-center">
          <span className="size-1.5 rounded-full bg-[#3a465e]" />
        </div>
        {children}
      </div>
      <div className="relative flex h-4 w-full justify-center rounded-t-xs rounded-b-2xl bg-linear-to-b from-[#e6e9f0] to-[#a7afbe]">
        <span className="h-1.5 w-36 rounded-b-lg bg-[#b4bccb]" />
      </div>
    </div>
  );
};

export default MacbookFrame;
