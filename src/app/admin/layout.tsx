

"use client";

import { SidebarProvider, Sidebar, SidebarTrigger, SidebarContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarHeader, SidebarMenuBadge } from "@/components/ui/sidebar";
import { Home, Newspaper, ShoppingBag, Settings, Star, Users, Building, LogOut, Inbox, User, Shield, Send, Calculator, MessageSquareQuote, BarChart, FileText, ClipboardList } from "lucide-react";
import Logo from "@/components/bobbyplast/Logo";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { AdminProvider } from "@/context/admin-context";
import AdminHeader from "@/components/bobbyplast/AdminHeader";
import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { auth, firestore } from "@/lib/firebase/client";
import { signOut } from "firebase/auth";
import { collection, query, where, getCountFromServer, Timestamp } from "firebase/firestore";

const AdminLayoutContent = ({ children }: { children: React.ReactNode }) => {
  const [pageTitle, setPageTitle] = useState("Dashboard");
  const pathname = usePathname();
  const router = useRouter();
  const { language } = useLanguage();
  const t = translations[language].adminSidebar;

  const [newSubmissions, setNewSubmissions] = useState(0);
  const [newOffers, setNewOffers] = useState(0);
  const [newTestimonials, setNewTestimonials] = useState(0);

  useEffect(() => {
    const fetchCounts = async () => {
        try {
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            const todayTimestamp = Timestamp.fromDate(today);

            const submissionsQuery = query(collection(firestore, 'contact_submissions'), where('createdAt', '>=', todayTimestamp));
            const offersQuery = query(collection(firestore, 'offer_submissions'), where('createdAt', '>=', todayTimestamp));
            const testimonialsQuery = query(collection(firestore, 'testimonial_submissions'), where('createdAt', '>=', todayTimestamp));
            
            const [submissionsSnap, offersSnap, testimonialsSnap] = await Promise.all([
                getCountFromServer(submissionsQuery),
                getCountFromServer(offersQuery),
                getCountFromServer(testimonialsQuery),
            ]);

            setNewSubmissions(submissionsSnap.data().count);
            setNewOffers(offersSnap.data().count);
            setNewTestimonials(testimonialsSnap.data().count);

        } catch (error) {
            console.error("Failed to fetch new submission counts:", error);
        }
    }
    fetchCounts();
  }, [pathname]); // Refetch on path change in case user navigates away and comes back

   const handleLogout = async () => {
      try {
        await signOut(auth);
        router.push('/admin/login');
      } catch (error) {
        console.error("Error signing out: ", error);
      }
  }

  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  const menuItems = [
      { href: "/admin/dashboard", tooltip: t.dashboard, icon: Home, label: t.dashboard },
      { href: "/admin/content", tooltip: t.content, icon: ClipboardList, label: t.content },
      { href: "/admin/projects", tooltip: t.projects, icon: Building, label: t.projects },
      { href: "/admin/products", tooltip: t.products, icon: ShoppingBag, label: t.products },
      { href: "/admin/blog", tooltip: t.blog, icon: Newspaper, label: t.blog },
      { href: "/admin/services", tooltip: t.services, icon: Star, label: t.services },
      { href: "/admin/testimonials", tooltip: t.testimonials, icon: Users, label: t.testimonials },
      { href: "/admin/offers", tooltip: t.offers, icon: Send, label: t.offers, badge: newOffers },
      { href: "/admin/submissions", tooltip: t.submissions, icon: Inbox, label: t.submissions, badge: newSubmissions },
      { href: "/admin/testimonial-submissions", tooltip: t.testimonialSubmissions, icon: MessageSquareQuote, label: t.testimonialSubmissions, badge: newTestimonials },
      { href: "/admin/analysis", tooltip: t.analysis, icon: BarChart, label: t.analysis },
      { href: "/admin/admins", tooltip: t.admins, icon: Shield, label: t.admins },
      { href: "/admin/profile", tooltip: t.profile, icon: User, label: t.profile },
      { href: "/admin/settings", tooltip: t.settings, icon: Settings, label: t.settings },
      { href: "/admin/about-page", tooltip: t.aboutPage, icon: FileText, label: t.aboutPage },
      { href: "/admin/calculator-settings", tooltip: t.calculatorSettings, icon: Calculator, label: t.calculatorSettings },
  ]

  return (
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
              {menuItems.map(item => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton asChild tooltip={item.tooltip} isActive={pathname === item.href}>
                    <Link href={item.href}>
                      <item.icon />
                      <span>{item.label}</span>
                       {item.badge && item.badge > 0 ? <SidebarMenuBadge className="bg-destructive text-destructive-foreground">{item.badge}</SidebarMenuBadge> : null}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarContent>
          <SidebarHeader>
             <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton onClick={handleLogout} tooltip={t.logout}>
                    <LogOut />
                    <span>{t.logout}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
          </SidebarHeader>
        </Sidebar>
        <main className="flex-1 flex flex-col">
          <AdminHeader title={pageTitle} />
          <div className="flex-1 overflow-y-auto">{children}</div>
        </main>
      </SidebarProvider>
    </AdminProvider>
  )
}


export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  return (
    <AdminLayoutContent>{children}</AdminLayoutContent>
  );
}

    