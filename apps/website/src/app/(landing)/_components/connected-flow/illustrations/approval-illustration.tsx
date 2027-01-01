const ApprovalIllustration: React.FC = () => {
  return (
    <div className="absolute top-9 left-3.75 flex w-70 flex-col gap-4 rounded-2xl border border-border bg-surface p-4 drop-shadow-[0px_8px_12px_#0f172912]">
      <div className="flex items-center gap-3">
        <span className="flex size-8 items-center justify-center rounded-full bg-grape text-label-s text-text-inverse">
          AK
        </span>
        <div className="flex flex-col gap-0.5">
          <p className="text-label-m">Approval requested</p>
          <p className="text-body-s text-text-secondary">Office supplies · $180.00</p>
        </div>
      </div>
      <div className="flex gap-2 text-center text-label-s">
        <span className="w-30 rounded-full bg-primary p-2.5 text-text-inverse">Approve</span>
        <span className="w-30 rounded-full bg-subtle p-2.5">Reject</span>
      </div>
    </div>
  );
};

export default ApprovalIllustration;
