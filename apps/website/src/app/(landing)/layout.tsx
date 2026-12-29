import { Footer, Navbar } from "@/components";

interface IProps {
  children: React.ReactNode;
}

export default function LandingLayout(props: Readonly<IProps>) {
  const { children } = props;

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
