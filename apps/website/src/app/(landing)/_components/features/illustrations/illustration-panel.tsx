interface IProps {
  children: React.ReactNode;
}

const IllustrationPanel: React.FC<IProps> = (props) => {
  const { children } = props;

  return (
    <div className="flex h-46 flex-col items-start justify-between rounded-md bg-surface px-4 py-5 shadow-card">
      {children}
    </div>
  );
};

export default IllustrationPanel;
