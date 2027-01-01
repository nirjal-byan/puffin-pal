import ApprovalIllustration from "./illustrations/approval-illustration";
import PaymentIllustration from "./illustrations/payment-illustration";
import RecordIllustration from "./illustrations/record-illustration";
import ReportIllustration from "./illustrations/report-illustration";

export const FLOW_STEPS = [
  {
    title: "Record it",
    description: "Add an expense or bill with its receipt attached.",
    visualClassName: "h-72",
    className: "from-[#ffeeeb] via-[#fffbfa]",
    placementClassName: "lg:col-start-1 lg:row-span-2 lg:row-start-1",
    delay: 0,
    Illustration: RecordIllustration,
  },
  {
    title: "Approve it",
    description: "Send it for approval and keep the decision on the record.",
    visualClassName: "h-52.5",
    className: "from-[#f1ecff] via-[#fbfaff]",
    placementClassName: "lg:col-start-2 lg:row-start-1",
    delay: 0.12,
    Illustration: ApprovalIllustration,
  },
  {
    title: "Pay it",
    description: "Record the payment against the bill it settles.",
    visualClassName: "h-52.5",
    className: "from-[#e5f9f0] via-[#f9fdfb]",
    placementClassName: "lg:col-start-1 lg:row-start-3",
    delay: 0.12,
    Illustration: PaymentIllustration,
  },
  {
    title: "See it",
    description: "It shows up in your reports without typing it twice.",
    visualClassName: "h-72",
    className: "from-[#e9f1ff] via-[#fafbff]",
    placementClassName: "lg:col-start-2 lg:row-span-2 lg:row-start-2",
    delay: 0.24,
    Illustration: ReportIllustration,
  },
];
