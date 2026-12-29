import Image from "next/image";
import Link from "next/link";

const BrandLogo: React.FC = () => {
  return (
    <Link href="/" className="group flex shrink-0 items-center gap-2">
      <span className="relative block size-11 transition motion-safe:group-hover:-rotate-8">
        <Image src="/svgs/puffin.svg" alt="" width={43} height={41} priority />
      </span>
      <span className="text-heading-m text-navy">PuffinPal</span>
    </Link>
  );
};

export default BrandLogo;
