import DesktopMenuBar from "./desktop-menu-bar";
import DesktopWindow from "./desktop-window";

interface IProps {
  children: React.ReactNode;
}

const DesktopScreen: React.FC<IProps> = (props) => {
  const { children } = props;

  return (
    <div className="hidden w-full max-w-270 flex-col overflow-hidden rounded-xl border border-border-primary shadow-float lg:flex bg-linear-to-br from-[#b9dcff] via-[#4d9bff] to-[#07308e] text-left">
      <DesktopMenuBar />
      <DesktopWindow>{children}</DesktopWindow>
    </div>
  );
};

export default DesktopScreen;
