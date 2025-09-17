
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useMounted } from "@/hooks/use-mounted";
import { Skeleton } from "@/components/ui/skeleton";

export default function AdminRootPage() {
  const router = useRouter();
  const mounted = useMounted();

  useEffect(() => {
    if (mounted) {
      router.replace("/admin/dashboard");
    }
  }, [router, mounted]);

  // Show a loading state while redirecting
  return (
    <div className="p-8">
        <div className="space-y-4">
            <Skeleton className="h-8 w-1/4" />
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <Skeleton className="h-28 w-full" />
                <Skeleton className="h-28 w-full" />
                <Skeleton className="h-28 w-full" />
                <Skeleton className="h-28 w-full" />
            </div>
             <Skeleton className="h-40 w-full" />
        </div>
    </div>
  );
}
