"use client";

import { AppSidebar } from "@/components/AppSidebar";
import { Logo } from "@/components/Logo";
import { NotificationDropdown } from "@/components/NotificationDropdown";
import { Button } from "@/components/ui/button";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Spinner } from "@/components/ui/spinner";
import { UserAvatarSkeleton } from "@/components/UserAvatar";
import { signOut } from "@/utils/helpers";
import { LogOut, Menu } from "lucide-react";
import dynamic from "next/dynamic";
import { redirect } from "next/navigation";
import { toast } from "sonner";

const UserAvatar = dynamic(() => import("@/components/UserAvatar"), {
  loading: () => <UserAvatarSkeleton />,
  ssr: false,
});

const ThemeToggle = dynamic(() => import("@/components/ThemeToggle"), {
  loading: () => <Spinner className="size-8" />,
  ssr: false,
});

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const handleLogout = async () => {
    const result = await signOut();

    if (result?.error) {
      toast.error(result.error.message);
      return;
    }

    toast.success("Logged out successfully");
    redirect("/login");
  };
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <AppSidebar />
        <div className="flex flex-1 flex-col">
          <header className="border-b border-border bg-card">
            <div className="flex h-16 items-center justify-between px-6">
              <div className="flex items-center gap-4">
                <SidebarTrigger>
                  <Menu className="h-5 w-5" />
                </SidebarTrigger>
                <Logo size={150}/>
              </div>

              <div className="flex items-center gap-4">
                <NotificationDropdown />
                <ThemeToggle />

                <UserAvatar />

                <Button variant="ghost" size="icon" onClick={handleLogout}>
                  <LogOut className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </header>
          <div>{children}</div>
        </div>
      </div>
    </SidebarProvider>
  );
}
