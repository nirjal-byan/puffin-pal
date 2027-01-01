import Image from "next/image";

const PaymentIllustration: React.FC = () => {
  return (
    <div className="absolute top-6 left-8.75 flex w-60 flex-col items-center gap-2 rounded-2xl border border-border bg-surface p-4 drop-shadow-[0px_8px_12px_#0f172912]">
      <Image src="/svgs/flow/banknote.svg" alt="" width={28} height={28} />
      <p className="text-heading-l">$180.00</p>
      <span className="rounded-full bg-mint-soft px-2.5 py-1.25 text-label-s text-mint-text">
        Payment recorded
      </span>
      <p className="text-body-s text-text-secondary">Bank transfer</p>
    </div>
  );
};

export default PaymentIllustration;
