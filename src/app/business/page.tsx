import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import { TopChannels } from "@/components/Tables/top-channels";
import { TopChannelsSkeleton } from "@/components/Tables/top-channels/skeleton";
import { Metadata } from "next";
import { Suspense } from "react";
import { Business } from "./business-data/page";

export const metadata: Metadata = {
  title: "Business",
};

const BusinessPage = () => {
  return (
    <>
      <Breadcrumb pageName="Business" />

      <div className="space-y-10">
          <Business />
      </div>
    </>
  );
};

export default BusinessPage;
