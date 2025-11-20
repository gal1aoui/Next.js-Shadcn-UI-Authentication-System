"use client";

import { AppSidebar } from "@/components/AppSidebar";
import { Logo } from "@/components/Logo";
import { NotificationDropdown } from "@/components/NotificationDropdown";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { useAuth } from "@/contexts/AuthContext";
import { LogOut, Menu } from "lucide-react";
import { toast } from "sonner";

export default function layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully");
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };
  return (
    <ProtectedRoute>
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
                  <Logo className="h-8 w-8" />
                  <h1 className="text-xl font-bold">WeConnect</h1>
                </div>

                <div className="flex items-center gap-4">
                  <NotificationDropdown />
                  <ThemeToggle />

                  <Avatar>
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {user && getInitials(user.name)}
                    </AvatarFallback>
                  </Avatar>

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
    </ProtectedRoute>
  );
}
