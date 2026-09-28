"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  Newspaper,
  ShoppingBag,
  Star,
  Users,
  Building2,
  PlusCircle,
  Code,
  LogIn,
  Send,
  Inbox,
  MessageSquareQuote,
  Sparkles,
  ArrowRight,
  Calculator,
  SlidersHorizontal,
  Clock,
  ExternalLink,
  ShieldCheck,
  TrendingUp,
  Activity,
  Layers,
} from "lucide-react";
import { firestore } from "@/lib/firebase/client";
import { collection, getCountFromServer, query, orderBy, limit, getDocs, Timestamp } from "firebase/firestore";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { Skeleton } from "@/components/ui/skeleton";
import { useAdmin } from "@/context/admin-context";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import Link from "next/link";
import { format, formatDistanceToNow } from "date-fns";
import { bg, enUS } from "date-fns/locale";
import type { AdminUser } from "@/lib/types";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
} from "recharts";

type Counts = {
  products: number;
  blog_posts: number;
  services: number;
  testimonials: number;
  projects: number;
  offers: number;
  submissions: number;
  testimonial_submissions: number;
};

type RecentLogin = {
  email?: string;
  lastLogin: string;
};

export default function DashboardPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [currentDate, setCurrentDate] = useState<Date | null>(null);
  const [counts, setCounts] = useState<Counts>({
    products: 0,
    blog_posts: 0,
    services: 0,
    testimonials: 0,
    projects: 0,
    offers: 0,
    submissions: 0,
    testimonial_submissions: 0,
  });
  const [recentLogins, setRecentLogins] = useState<RecentLogin[]>([]);
  const { language } = useLanguage();
  const t = translations[language].adminDashboard;
  const { setPageTitle, user, userRole } = useAdmin();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const fetchDashboardData = useCallback(async () => {
    try {
      const products_snapshot = getCountFromServer(collection(firestore, "products"));
      const blog_posts_snapshot = getCountFromServer(collection(firestore, "blog_posts"));
      const services_snapshot = getCountFromServer(collection(firestore, "services"));
      const testimonials_snapshot = getCountFromServer(collection(firestore, "testimonials"));
      const projects_snapshot = getCountFromServer(collection(firestore, "projects"));
      const offers_snapshot = getCountFromServer(collection(firestore, "offer_submissions"));
      const submissions_snapshot = getCountFromServer(collection(firestore, "contact_submissions"));
      const testimonial_submissions_snapshot = getCountFromServer(collection(firestore, "testimonial_submissions"));

      const loginsQuery = query(collection(firestore, "admins"), orderBy("lastLogin", "desc"), limit(5));
      const logins_snapshot = getDocs(loginsQuery);

      const [
        productsSnap,
        blogPostsSnap,
        servicesSnap,
        testimonialsSnap,
        projectsSnap,
        offersSnap,
        submissionsSnap,
        testSubmissionsSnap,
        loginsSnap,
      ] = await Promise.all([
        products_snapshot,
        blog_posts_snapshot,
        services_snapshot,
        testimonials_snapshot,
        projects_snapshot,
        offers_snapshot,
        submissions_snapshot,
        testimonial_submissions_snapshot,
        logins_snapshot,
      ]);

      setCounts({
        products: productsSnap.data().count,
        blog_posts: blogPostsSnap.data().count,
        services: servicesSnap.data().count,
        testimonials: testimonialsSnap.data().count,
        projects: projectsSnap.data().count,
        offers: offersSnap.data().count,
        submissions: submissionsSnap.data().count,
        testimonial_submissions: testSubmissionsSnap.data().count,
      });

      const loginsData = loginsSnap.docs
        .map((doc) => {
          const data = doc.data() as AdminUser & { lastLogin: Timestamp };
          return {
            email: data.email,
            lastLogin: data.lastLogin?.toDate().toISOString(),
          };
        })
        .filter((login) => login.lastLogin);
      setRecentLogins(loginsData);
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    setPageTitle(t.title);
    fetchDashboardData();
  }, [language, setPageTitle, t.title, fetchDashboardData]);

  useEffect(() => {
    setCurrentDate(new Date());
    const timer = setInterval(() => {
      setCurrentDate(new Date());
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  // Time of day greeting
  const getGreeting = () => {
    const hour = currentDate ? currentDate.getHours() : new Date().getHours();
    if (language === "BG") {
      if (hour >= 5 && hour < 12) return "Добро утро";
      if (hour >= 12 && hour < 18) return "Добър ден";
      return "Добър вечер";
    } else {
      if (hour >= 5 && hour < 12) return "Good morning";
      if (hour >= 12 && hour < 18) return "Good afternoon";
      return "Good evening";
    }
  };

  const getInitials = (email?: string | null) => {
    if (!email) return "AD";
    const parts = email.split("@")[0].split(/[._-]/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return email.slice(0, 2).toUpperCase();
  };

  if (loading) {
    return (
      <div className="p-4 sm:p-6 md:p-8 space-y-8 max-w-7xl mx-auto">
        <Skeleton className="h-48 w-full rounded-2xl" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {[...Array(5)].map((_, i) => (
            <Skeleton key={i} className="h-32 w-full rounded-xl" />
          ))}
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <Skeleton className="h-72 w-full rounded-xl" />
          <Skeleton className="h-72 w-full rounded-xl" />
        </div>
      </div>
    );
  }

  // Chart data
  const chartData = [
    {
      name: language === "BG" ? "Проекти" : "Projects",
      count: counts.projects,
      fill: "hsl(205 88% 48%)",
    },
    {
      name: language === "BG" ? "Продукти" : "Products",
      count: counts.products,
      fill: "hsl(160 84% 39%)",
    },
    {
      name: language === "BG" ? "Услуги" : "Services",
      count: counts.services,
      fill: "hsl(262 83% 58%)",
    },
    {
      name: language === "BG" ? "Блог" : "Blog",
      count: counts.blog_posts,
      fill: "hsl(38 92% 50%)",
    },
    {
      name: language === "BG" ? "Отзиви" : "Reviews",
      count: counts.testimonials,
      fill: "hsl(340 75% 55%)",
    },
  ];

  // Primary metric KPI cards
  const statCards = [
    {
      title: t.projects,
      count: counts.projects,
      subtitle: t.totalProjects,
      icon: Building2,
      href: "/admin/projects",
      colorClass: "from-blue-500/20 to-sky-500/5 text-blue-600 dark:text-blue-400 border-blue-500/20",
      iconBg: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
    },
    {
      title: t.products,
      count: counts.products,
      subtitle: t.totalProducts,
      icon: ShoppingBag,
      href: "/admin/products",
      colorClass: "from-emerald-500/20 to-teal-500/5 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
      iconBg: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
    },
    {
      title: t.services,
      count: counts.services,
      subtitle: t.servicesOffered,
      icon: Sparkles,
      href: "/admin/services",
      colorClass: "from-violet-500/20 to-purple-500/5 text-violet-600 dark:text-violet-400 border-violet-500/20",
      iconBg: "bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/20",
    },
    {
      title: t.blogPosts,
      count: counts.blog_posts,
      subtitle: t.totalPosts,
      icon: Newspaper,
      href: "/admin/blog",
      colorClass: "from-amber-500/20 to-orange-500/5 text-amber-600 dark:text-amber-400 border-amber-500/20",
      iconBg: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
    },
    {
      title: t.testimonials,
      count: counts.testimonials,
      subtitle: t.customerTestimonials,
      icon: Star,
      href: "/admin/testimonials",
      colorClass: "from-rose-500/20 to-pink-500/5 text-rose-600 dark:text-rose-400 border-rose-500/20",
      iconBg: "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20",
    },
  ];

  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-8 max-w-7xl mx-auto">
      {/* 1. Executive Hero Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl border border-border/80 bg-gradient-to-br from-card via-card/90 to-primary/5 p-6 sm:p-8 shadow-sm transition-all">
        {/* Glow backdrop shapes */}
        <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-primary/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-sky-500/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="px-2.5 py-0.5 text-xs font-semibold bg-primary/10 text-primary border-primary/30">
                ✨ Bobby Plast Control Center
              </Badge>
              {userRole && (
                <Badge
                  variant="outline"
                  className={`text-[10px] px-2 py-0.5 font-bold uppercase ${
                    userRole === "Developer"
                      ? "border-violet-500/30 text-violet-600 dark:text-violet-400 bg-violet-500/10"
                      : "border-primary/30 text-primary bg-primary/10"
                  }`}
                >
                  {userRole}
                </Badge>
              )}
            </div>

            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
                {getGreeting()}, {user?.email ? user.email.split("@")[0] : "Admin"}!
              </h2>
              <p className="text-muted-foreground text-sm mt-1 leading-relaxed">
                {t.welcome.subtitle}
              </p>
            </div>

            {/* Quick action buttons */}
            <div className="flex flex-wrap gap-2 pt-1">
              <Button asChild size="sm" className="h-8 text-xs font-medium rounded-lg shadow-xs">
                <Link href="/admin/projects/new">
                  <PlusCircle className="mr-1.5 h-3.5 w-3.5" />
                  {language === "BG" ? "Нов проект" : "New Project"}
                </Link>
              </Button>
              <Button asChild variant="outline" size="sm" className="h-8 text-xs font-medium rounded-lg border-border/80">
                <Link href="/admin/products/new">
                  <PlusCircle className="mr-1.5 h-3.5 w-3.5" />
                  {language === "BG" ? "Нов продукт" : "New Product"}
                </Link>
              </Button>
              <Button asChild variant="outline" size="sm" className="h-8 text-xs font-medium rounded-lg border-border/80">
                <Link href="/admin/blog/new">
                  <PlusCircle className="mr-1.5 h-3.5 w-3.5" />
                  {language === "BG" ? "Нова статия" : "New Post"}
                </Link>
              </Button>
            </div>
          </div>

          {/* Right status badge + live time */}
          <div className="flex flex-col sm:items-end gap-2 shrink-0 bg-background/50 border border-border/60 rounded-xl p-3.5 backdrop-blur-md">
            <div className="flex items-center gap-2 text-xs font-medium text-emerald-600 dark:text-emerald-400">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Firestore Realtime Sync</span>
            </div>
            {currentDate && (
              <div className="text-xs text-muted-foreground font-medium flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" />
                {language === "BG"
                  ? format(currentDate, "PPPP, HH:mm", { locale: bg })
                  : format(currentDate, "PPPP, HH:mm", { locale: enUS })}
              </div>
            )}
            <div className="flex items-center gap-1 text-[11px] text-muted-foreground pt-1 border-t border-border/40 w-full sm:justify-end">
              <Code size={12} />
              <Link
                href="https://gkdev.org"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors font-medium"
              >
                {t.welcome.developedBy}
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* 2. 5 High-Impact KPI Stat Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.title}
              href={card.href}
              className="group relative rounded-xl border border-border/70 bg-card p-5 shadow-xs transition-all duration-300 hover:border-primary/40 hover:shadow-md hover:-translate-y-0.5 overflow-hidden block"
            >
              {/* Subtle gradient hover wash */}
              <div className={`absolute inset-0 bg-gradient-to-br ${card.colorClass} opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`} />

              <div className="relative z-10 flex flex-col justify-between h-full space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground group-hover:text-foreground transition-colors">
                    {card.title}
                  </span>
                  <div className={`p-2 rounded-lg border ${card.iconBg} transition-transform group-hover:scale-110 duration-200`}>
                    <Icon className="h-4 w-4" />
                  </div>
                </div>

                <div>
                  <div className="text-3xl font-extrabold text-foreground tracking-tight">
                    {card.count}
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
                    {card.subtitle}
                  </p>
                </div>

                <div className="flex items-center text-[11px] font-semibold text-primary/80 group-hover:text-primary pt-1 transition-colors">
                  <span>{language === "BG" ? "Управление" : "Manage"}</span>
                  <ArrowRight className="ml-1 h-3 w-3 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* 3. Middle Section: Inquiries Radar & Content Distribution Chart */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Content Distribution Chart (7 cols) */}
        <Card className="lg:col-span-7 border-border/70 shadow-xs">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base font-bold flex items-center gap-2">
                  <Activity className="h-4 w-4 text-primary" />
                  {language === "BG" ? "Разпределение на съдържанието" : "Content Distribution"}
                </CardTitle>
                <CardDescription className="text-xs">
                  {language === "BG"
                    ? "Активни елементи в каталога и сайта"
                    : "Active items across catalog and site sections"}
                </CardDescription>
              </div>
              <Badge variant="outline" className="text-xs font-semibold">
                {counts.projects + counts.products + counts.services + counts.blog_posts + counts.testimonials}{" "}
                {language === "BG" ? "общо" : "total"}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="pt-4">
            {mounted ? (
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <XAxis
                      dataKey="name"
                      stroke="#888888"
                      fontSize={11}
                      tickLine={false}
                      axisLine={false}
                    />
                    <YAxis
                      stroke="#888888"
                      fontSize={11}
                      tickLine={false}
                      axisLine={false}
                      allowDecimals={false}
                    />
                    <Tooltip
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          return (
                            <div className="rounded-lg border border-border bg-popover/95 p-2 shadow-md backdrop-blur-md">
                              <p className="text-xs font-semibold text-popover-foreground">
                                {payload[0].payload.name}
                              </p>
                              <p className="text-sm font-bold text-primary">
                                {payload[0].value} {language === "BG" ? "записа" : "items"}
                              </p>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                    <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="h-64 flex items-center justify-center text-xs text-muted-foreground">
                Loading analytics...
              </div>
            )}
          </CardContent>
        </Card>

        {/* Right: Inquiries & Leads Radar (5 cols) */}
        <Card className="lg:col-span-5 border-border/70 shadow-xs flex flex-col justify-between">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base font-bold flex items-center gap-2">
                <Inbox className="h-4 w-4 text-emerald-500" />
                {language === "BG" ? "Входящи запитвания" : "Inquiries & Leads"}
              </CardTitle>
              <Badge variant="outline" className="text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20">
                {counts.offers + counts.submissions + counts.testimonial_submissions} {language === "BG" ? "подадени" : "received"}
              </Badge>
            </div>
            <CardDescription className="text-xs">
              {language === "BG" ? "Нови клиентски запитвания, оферти и отзиви" : "Customer inquiries, offer requests & reviews"}
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-3 flex-1 flex flex-col justify-center">
            {/* Offer Submissions */}
            <Link
              href="/admin/offers"
              className="flex items-center justify-between p-3 rounded-xl border border-border/60 bg-muted/30 hover:bg-muted/60 transition-colors group"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                  <Send className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-foreground group-hover:text-primary transition-colors">
                    {language === "BG" ? "Запитвания за оферта" : "Offer Requests"}
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    {language === "BG" ? "Форма калкулатор и запитвания" : "Price estimates & custom requests"}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="font-bold text-xs">
                  {counts.offers}
                </Badge>
                <ArrowRight className="h-3.5 w-3.5 text-muted-foreground group-hover:translate-x-0.5 transition-transform" />
              </div>
            </Link>

            {/* Contact Messages */}
            <Link
              href="/admin/submissions"
              className="flex items-center justify-between p-3 rounded-xl border border-border/60 bg-muted/30 hover:bg-muted/60 transition-colors group"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                  <Inbox className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-foreground group-hover:text-primary transition-colors">
                    {language === "BG" ? "Контактни форми" : "Contact Messages"}
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    {language === "BG" ? "Директни клиентски съобщения" : "Direct form submissions"}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="font-bold text-xs">
                  {counts.submissions}
                </Badge>
                <ArrowRight className="h-3.5 w-3.5 text-muted-foreground group-hover:translate-x-0.5 transition-transform" />
              </div>
            </Link>

            {/* Testimonial Submissions */}
            <Link
              href="/admin/testimonial-submissions"
              className="flex items-center justify-between p-3 rounded-xl border border-border/60 bg-muted/30 hover:bg-muted/60 transition-colors group"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                  <MessageSquareQuote className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-foreground group-hover:text-primary transition-colors">
                    {language === "BG" ? "Подадени отзиви" : "Review Submissions"}
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    {language === "BG" ? "Чакащи одобрение отзиви" : "Reviews awaiting approval"}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="font-bold text-xs">
                  {counts.testimonial_submissions}
                </Badge>
                <ArrowRight className="h-3.5 w-3.5 text-muted-foreground group-hover:translate-x-0.5 transition-transform" />
              </div>
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* 4. Bottom Grid: Bento Quick Actions + Recent Activity Feed */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Quick Tools Bento */}
        <Card className="border-border/70 shadow-xs">
          <CardHeader>
            <CardTitle className="text-base font-bold flex items-center gap-2">
              <Layers className="h-4 w-4 text-primary" />
              {t.quickTools.title}
            </CardTitle>
            <CardDescription className="text-xs">
              {language === "BG" ? "Бързи връзки за често използвани модули" : "Quick access to frequently managed sections"}
            </CardDescription>
          </CardHeader>
          <CardContent className="grid sm:grid-cols-2 gap-3">
            <Button
              asChild
              variant="outline"
              className="h-14 justify-start p-3 rounded-xl border-border/70 hover:border-primary/40 hover:bg-primary/5 transition-all group"
            >
              <Link href="/admin/projects">
                <div className="p-2 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 mr-2.5">
                  <Building2 className="h-4 w-4" />
                </div>
                <div className="text-left truncate">
                  <p className="font-semibold text-xs text-foreground group-hover:text-primary transition-colors">
                    {t.quickTools.projects}
                  </p>
                  <p className="text-[10px] text-muted-foreground">
                    {counts.projects} {language === "BG" ? "активни проекта" : "projects"}
                  </p>
                </div>
              </Link>
            </Button>

            <Button
              asChild
              variant="outline"
              className="h-14 justify-start p-3 rounded-xl border-border/70 hover:border-primary/40 hover:bg-primary/5 transition-all group"
            >
              <Link href="/admin/products">
                <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 mr-2.5">
                  <ShoppingBag className="h-4 w-4" />
                </div>
                <div className="text-left truncate">
                  <p className="font-semibold text-xs text-foreground group-hover:text-primary transition-colors">
                    {t.quickTools.products}
                  </p>
                  <p className="text-[10px] text-muted-foreground">
                    {counts.products} {language === "BG" ? "продукта в каталог" : "products"}
                  </p>
                </div>
              </Link>
            </Button>

            <Button
              asChild
              variant="outline"
              className="h-14 justify-start p-3 rounded-xl border-border/70 hover:border-primary/40 hover:bg-primary/5 transition-all group"
            >
              <Link href="/admin/blog">
                <div className="p-2 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 mr-2.5">
                  <Newspaper className="h-4 w-4" />
                </div>
                <div className="text-left truncate">
                  <p className="font-semibold text-xs text-foreground group-hover:text-primary transition-colors">
                    {t.quickTools.blog}
                  </p>
                  <p className="text-[10px] text-muted-foreground">
                    {counts.blog_posts} {language === "BG" ? "публикувани статии" : "articles"}
                  </p>
                </div>
              </Link>
            </Button>

            <Button
              asChild
              variant="outline"
              className="h-14 justify-start p-3 rounded-xl border-border/70 hover:border-primary/40 hover:bg-primary/5 transition-all group"
            >
              <Link href="/admin/calculator-settings">
                <div className="p-2 rounded-lg bg-violet-500/10 text-violet-600 dark:text-violet-400 mr-2.5">
                  <Calculator className="h-4 w-4" />
                </div>
                <div className="text-left truncate">
                  <p className="font-semibold text-xs text-foreground group-hover:text-primary transition-colors">
                    {language === "BG" ? "Цени за калкулатор" : "Calculator Pricing"}
                  </p>
                  <p className="text-[10px] text-muted-foreground">
                    {language === "BG" ? "Формули & ценови коефициенти" : "Formula multipliers"}
                  </p>
                </div>
              </Link>
            </Button>
          </CardContent>
        </Card>

        {/* Recent Admin Activity Feed */}
        <Card className="border-border/70 shadow-xs">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base font-bold flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-primary" />
                  {t.recentActivity}
                </CardTitle>
                <CardDescription className="text-xs">
                  {language === "BG" ? "История на последните влизания в системата" : "Recent administrative sign-in events"}
                </CardDescription>
              </div>
              <Badge variant="outline" className="text-xs">
                {recentLogins.length} {language === "BG" ? "сесии" : "sessions"}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            {recentLogins.length > 0 ? (
              <div className="space-y-3">
                {recentLogins.map((login, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-2.5 rounded-xl border border-border/50 bg-muted/20 hover:bg-muted/40 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Avatar className="h-8 w-8 border border-border">
                        <AvatarFallback className="text-[10px] font-bold bg-primary/10 text-primary">
                          {getInitials(login.email)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-foreground truncate">
                          {login.email || "Unknown User"}
                        </p>
                        <p className="text-[10px] text-muted-foreground">
                          {formatDistanceToNow(new Date(login.lastLogin), {
                            addSuffix: true,
                            locale: language === "BG" ? bg : enUS,
                          })}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                      <span className="text-[10px] font-medium text-muted-foreground">Verified</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-8 text-center text-xs text-muted-foreground">
                {t.noRecentActivity}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
