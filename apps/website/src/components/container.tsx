interface IProps {
  children: React.ReactNode;
  className?: string;
}

const Container: React.FC<IProps> = (props) => {
  const { children, className = "" } = props;

  return <div className={`mx-auto w-full max-w-page px-6 ${className}`}>{children}</div>;
};

export default Container;
