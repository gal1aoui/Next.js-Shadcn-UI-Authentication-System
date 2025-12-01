"use client";

import { currentUser } from "@/lib/helpers";

export default function UserName() {
  return (
    <h2 className="text-3xl font-bold tracking-tight flex gap-2 items-center">
      Good morning, {currentUser?.name}
    </h2>
  );
}

export function UserNameSkeleton() {
  return <div className="h-6 w-2xs rounded-md bg-gray-200 animate-pulse"></div>;
}
