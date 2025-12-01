"use client";

import { currentUser } from "@/utils/helpers";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Skeleton } from "./ui/skeleton";

export default function UserAvatar() {
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };
  return (
    <Avatar>
      <AvatarFallback className="bg-primary text-primary-foreground">
        {currentUser && getInitials(currentUser.name)}
      </AvatarFallback>
    </Avatar>
  );
}

export function UserAvatarSkeleton() {
  return <Skeleton className="h-8 w-8 rounded-full relative" />;
}
