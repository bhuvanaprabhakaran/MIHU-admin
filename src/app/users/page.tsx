import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import { TopChannels } from "@/components/Tables/top-channels";
import { TopChannelsSkeleton } from "@/components/Tables/top-channels/skeleton";
import { Metadata } from "next";
import { Suspense } from "react";
import UserData from "./user-data/page";

export const metadata: Metadata = {
  title: "Users",
};

const UsersPage = () => {
  return (
    <>
      <Breadcrumb pageName="Users" />

      <div className="space-y-10">
        <Suspense fallback={<TopChannelsSkeleton />}>
          <UserData />
        </Suspense>
      </div>
    </>
  );
};

export default UsersPage;
