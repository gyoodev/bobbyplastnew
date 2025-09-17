
"use client";

import { SidebarProvider, Sidebar, SidebarTrigger, SidebarRail, SidebarContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarHeader } from "@/components/ui/sidebar";
import { Home, Newspaper, ShoppingBag, Settings, Star, Users, Building } from "lucide-react";
import Logo from "@/components/bobbyplast/Logo";
import { LanguageProvider } from "@/context/language-context";
import { AdminProvider } from "@/context/admin-context";
import AdminHeader from "@/components/bobbyplast/AdminHeader";
import { useState }from "react";
import { usePathname } from "next/navigation";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [pageTitle, setPageTitle] = useState("Dashboard");
  const pathname = usePathname();

  if (pathname === "/admin/login") {
    return (
        <LanguageProvider>
            {children}
        </LanguageProvider>
    );
  }

  return (
    <LanguageProvider>
      <AdminProvider setPageTitle={setPageTitle}>
        <SidebarProvider>
          <Sidebar>
            <SidebarHeader>
              <div className="flex items-center gap-2">
                <Logo />
                <SidebarTrigger className="ml-auto" />
              </div>
            </SidebarHeader>
            <SidebarContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton href="/admin/dashboard" tooltip="Dashboard">
                    <Home />
                    <span>Dashboard</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton href="/admin/projects" tooltip="Projects">
                    <Building />
                    <span>Projects</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton href="/admin/products" tooltip="Products">
                    <ShoppingBag />
                    <span>Products</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton href="/admin/blog" tooltip="Blog">
                    <Newspaper />
                    <span>Blog</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton href="/admin/services" tooltip="Services">
                    <Star />
                    <span>Services</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton href="/admin/testimonials" tooltip="Testimonials">
                    <Users />
                    <span>Testimonials</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton href="/admin/settings" tooltip="Settings">
                    <Settings />
                    <span>Settings</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarContent>
          </Sidebar>
          <main className="flex-1 flex flex-col">
            <AdminHeader title={pageTitle} />
            <div className="flex-1 overflow-y-auto">{children}</div>
          </main>
        </SidebarProvider>
      </AdminProvider>
    </LanguageProvider>
  );
}
