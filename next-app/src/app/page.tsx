import { FilterParams } from "@/domain/filters/filter.types";
import { EntriesTable } from "@/components/hacker-news/EntriesTable";
import SkeletonTable from "@/components/ui/SkeletonTable";
import { Suspense } from "react";

interface Props {
  searchParams: Promise<FilterParams>;
}

export default async function HomePage({ searchParams }: Props) {
  const params = await searchParams;
  return (
    <>
      <Suspense fallback={<SkeletonTable />}>
        <EntriesTable params={params} />
      </Suspense>
    </>
  );
}
