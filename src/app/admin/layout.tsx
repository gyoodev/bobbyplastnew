"use client";

import {
  SidebarProvider,
  Sidebar,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarHeader,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import {
  LayoutDashboard,
  Newspaper,
  ShoppingBag,
  Star,
  Users,
  Building2,
  LogOut,
  Inbox,
  UserCheck,
  ShieldCheck,
  Send,
  Calculator,
  MessageSquareQuote,
  BarChart3,
  FileText,
  FileEdit,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import Logo from "@/components/bobbyplast/Logo";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { AdminProvider } from "@/context/admin-context";
import AdminHeader from "@/components/bobbyplast/AdminHeader";
import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { auth, firestore } from "@/lib/firebase/client";
import { onAuthStateChanged, signOut, User } from "firebase/auth";
import { collection, query, where, getCountFromServer, Timestamp, doc, getDoc } from "firebase/firestore";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

const AdminLayoutContent = ({ children }: { children: React.ReactNode }) => {
  const [pageTitle, setPageTitle] = useState("Dashboard");
  const [user, setUser] = useState<User | null>(null);
  const [userRole, setUserRole] = useState<"Admin" | "Developer" | null>(null);
  const pathname = usePathname();
  const router = useRouter();
  const { language } = useLanguage();
  const t = translations[language].adminSidebar;

  const [newSubmissions, setNewSubmissions] = useState(0);
  const [newOffers, setNewOffers] = useState(0);
  const [newTestimonials, setNewTestimonials] = useState(0);

  // Listen to auth state and fetch user role
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        try {
          const docSnap = await getDoc(doc(firestore, "admins", currentUser.uid));
          if (docSnap.exists()) {
            const data = docSnap.data();
            if (data.is_developer) setUserRole("Developer");
            else if (data.is_admin) setUserRole("Admin");
          }
        } catch (err) {
          console.error("Could not fetch user role:", err);
        }
      } else {
        setUserRole(null);
      }
    });
    return () => unsub();
  }, []);

  // Fetch pending inquiry counts for badge alerts
  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const todayTimestamp = Timestamp.fromDate(today);

        const submissionsQuery = query(
          collection(firestore, "contact_submissions"),
          where("createdAt", ">=", todayTimestamp)
        );
        const offersQuery = query(
          collection(firestore, "offer_submissions"),
          where("createdAt", ">=", todayTimestamp)
        );
        const testimonialsQuery = query(
          collection(firestore, "testimonial_submissions"),
          where("createdAt", ">=", todayTimestamp)
        );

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
    };
    fetchCounts();
  }, [pathname]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.push("/admin/login");
    } catch (error) {
      console.error("Error signing out: ", error);
    }
  };

  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  const getInitials = (email?: string | null) => {
    if (!email) return "AD";
    const parts = email.split("@")[0].split(/[._-]/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return email.slice(0, 2).toUpperCase();
  };

  // Modern grouped sidebar structure
  const navigationSections = [
    {
      id: "overview",
      label: language === "BG" ? "Общ преглед" : "Overview",
      items: [
        { href: "/admin/dashboard", tooltip: t.dashboard, icon: LayoutDashboard, label: t.dashboard },
        { href: "/admin/analysis", tooltip: t.analysis, icon: BarChart3, label: t.analysis },
      ],
    },
    {
      id: "content",
      label: language === "BG" ? "Каталог & Съдържание" : "Content & Catalog",
      items: [
        { href: "/admin/projects", tooltip: t.projects, icon: Building2, label: t.projects },
        { href: "/admin/products", tooltip: t.products, icon: ShoppingBag, label: t.products },
        { href: "/admin/services", tooltip: t.services, icon: Sparkles, label: t.services },
        { href: "/admin/blog", tooltip: t.blog, icon: Newspaper, label: t.blog },
        { href: "/admin/testimonials", tooltip: t.testimonials, icon: Star, label: t.testimonials },
        { href: "/admin/content", tooltip: t.content, icon: FileEdit, label: t.content },
      ],
    },
    {
      id: "inbox",
      label: language === "BG" ? "Входящи & Лийдове" : "Inbox & Leads",
      items: [
        {
          href: "/admin/offers",
          tooltip: t.offers,
          icon: Send,
          label: t.offers,
          badge: newOffers,
          badgeBg: "bg-blue-500/15 text-blue-600 dark:text-blue-400 border-blue-500/30",
        },
        {
          href: "/admin/submissions",
          tooltip: t.submissions,
          icon: Inbox,
          label: t.submissions,
          badge: newSubmissions,
          badgeBg: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
        },
        {
          href: "/admin/testimonial-submissions",
          tooltip: t.testimonialSubmissions,
          icon: MessageSquareQuote,
          label: t.testimonialSubmissions,
          badge: newTestimonials,
          badgeBg: "bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30",
        },
      ],
    },
    {
      id: "settings",
      label: language === "BG" ? "Настройки & Страници" : "Settings & Pages",
      items: [
        { href: "/admin/about-page", tooltip: t.aboutPage, icon: FileText, label: t.aboutPage },
        { href: "/admin/calculator-settings", tooltip: t.calculatorSettings, icon: Calculator, label: t.calculatorSettings },
        { href: "/admin/settings", tooltip: t.settings, icon: SlidersHorizontal, label: t.settings },
      ],
    },
    {
      id: "team",
      label: language === "BG" ? "Система & Екип" : "System & Team",
      items: [
        { href: "/admin/admins", tooltip: t.admins, icon: ShieldCheck, label: t.admins },
        { href: "/admin/profile", tooltip: t.profile, icon: UserCheck, label: t.profile },
      ],
    },
  ];

  return (
    <AdminProvider
      setPageTitle={setPageTitle}
      pageTitle={pageTitle}
      user={user}
      userRole={userRole}
      newCounts={{ submissions: newSubmissions, offers: newOffers, testimonials: newTestimonials }}
    >
      <SidebarProvider>
        <Sidebar className="border-r border-border/70 bg-sidebar/95 backdrop-blur-md shadow-xs">
          {/* Header with branding */}
          <SidebarHeader className="p-4 pb-3 border-b border-sidebar-border/60">
            <div className="flex items-center justify-between">
              <Link href="/admin/dashboard" className="flex items-center gap-2.5 group">
                <Logo />
                <div className="flex flex-col">
                  <span className="text-xs font-bold uppercase tracking-wider text-foreground">
                    Bobby Plast
                  </span>
                  <span className="text-[10px] text-muted-foreground font-medium flex items-center gap-1">
                    Control Hub
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  </span>
                </div>
              </Link>
            </div>
          </SidebarHeader>

          {/* Grouped Navigation */}
          <SidebarContent className="px-2 py-3 space-y-4">
            {navigationSections.map((section, idx) => (
              <SidebarGroup key={section.id} className="p-0">
                <SidebarGroupLabel className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground/70">
                  {section.label}
                </SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu className="space-y-0.5">
                    {section.items.map((item) => {
                      const isActive = pathname === item.href;
                      const Icon = item.icon;
                      return (
                        <SidebarMenuItem key={item.href}>
                          <SidebarMenuButton
                            asChild
                            tooltip={item.tooltip}
                            isActive={isActive}
                            className={`h-9 px-2.5 rounded-lg text-xs font-medium transition-all ${
                              isActive
                                ? "bg-primary text-primary-foreground font-semibold shadow-xs hover:bg-primary/95 hover:text-primary-foreground"
                                : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                            }`}
                          >
                            <Link href={item.href} className="flex items-center justify-between w-full">
                              <div className="flex items-center gap-2.5 truncate">
                                <Icon className={`h-4 w-4 shrink-0 ${isActive ? "text-primary-foreground" : "text-muted-foreground"}`} />
                                <span className="truncate">{item.label}</span>
                              </div>
                              {item.badge && item.badge > 0 ? (
                                <span
                                  className={`ml-auto px-1.5 py-0.2 rounded-full text-[10px] font-bold border shrink-0 ${
                                    isActive
                                      ? "bg-primary-foreground text-primary border-primary-foreground/30"
                                      : item.badgeBg || "bg-destructive text-destructive-foreground"
                                  }`}
                                >
                                  {item.badge}
                                </span>
                              ) : null}
                            </Link>
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      );
                    })}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            ))}
          </SidebarContent>

          <SidebarSeparator className="my-1 opacity-60" />

          {/* User profile footer & quick logout */}
          <SidebarFooter className="p-3 border-t border-sidebar-border/60">
            <div className="flex items-center justify-between gap-2 p-1.5 rounded-xl bg-sidebar-accent/50 border border-sidebar-border/40">
              <Link href="/admin/profile" className="flex items-center gap-2.5 min-w-0 flex-1 hover:opacity-85 transition-opacity">
                <Avatar className="h-8 w-8 border border-border shrink-0">
                  <AvatarFallback className="bg-gradient-to-tr from-primary to-sky-400 text-primary-foreground font-semibold text-xs">
                    {getInitials(user?.email)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex flex-col min-w-0 flex-1 text-left">
                  <span className="text-xs font-semibold text-foreground truncate">
                    {user?.email ? user.email.split("@")[0] : "Admin"}
                  </span>
                  <div className="flex items-center gap-1">
                    {userRole && (
                      <Badge
                        variant="outline"
                        className={`text-[9px] px-1 py-0 h-3.5 uppercase font-bold border ${
                          userRole === "Developer"
                            ? "border-violet-500/30 text-violet-600 dark:text-violet-400 bg-violet-500/10"
                            : "border-primary/30 text-primary bg-primary/10"
                        }`}
                      >
                        {userRole}
                      </Badge>
                    )}
                  </div>
                </div>
              </Link>
              <button
                onClick={handleLogout}
                title={t.logout}
                className="h-8 w-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors shrink-0"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          </SidebarFooter>
        </Sidebar>

        <main className="flex-1 flex flex-col min-w-0 bg-background/50">
          <AdminHeader title={pageTitle} />
          <div className="flex-1 overflow-y-auto">{children}</div>
        </main>
      </SidebarProvider>
    </AdminProvider>
  );
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AdminLayoutContent>{children}</AdminLayoutContent>;
}