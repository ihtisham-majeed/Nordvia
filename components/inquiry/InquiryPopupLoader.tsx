"use client";

import dynamic from "next/dynamic";

const InquiryPopup = dynamic(() => import("./InquiryPopup"), { ssr: false });

export default function InquiryPopupLoader() {
  return <InquiryPopup />;
}
