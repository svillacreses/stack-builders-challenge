import { Suspense } from "react";
import { UsageParams } from "@/domain/usage.types";
import { UsageTable } from "@/components/hacker-news/UsageTable";
import SkeletonTable from "@/components/ui/SkeletonTable";

interface Props {
  searchParams: Promise<UsageParams>;
}

export default async function UsagePage({ searchParams }: Props) {
  const params = await searchParams;
  return (
    <>
      <Suspense fallback={<SkeletonTable />}>
        <UsageTable params={params} />
      </Suspense>
    </>
  );
}
