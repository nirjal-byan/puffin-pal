import Image from "next/image";
import Link from "next/link";

export function Brand() {
  return (
    <Link className="brand" href="/" aria-label="PuffinPal home">
      <Image src="/puffinpal-mark.png" alt="PuffinPal" width={565} height={565} priority />
    </Link>
  );
}
