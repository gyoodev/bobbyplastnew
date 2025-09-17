
"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Newspaper, ShoppingBag, Star, Users, Briefcase, PlusCircle } from "lucide-react";
import { supabase } from "@/lib/supabase/client";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { Skeleton } from "@/components/ui/skeleton";
import { useAdmin } from "@/context/admin-context";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { format } from "date-fns";
import { bg } from "date-fns/locale";

type Counts = {
    products: number;
    blog_posts: number;
    services: number;
    testimonials: number;
    projects: number;
}

export default function DashboardPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [currentDate, setCurrentDate] = useState<Date | null>(null);
  const [counts, setCounts] = useState<Counts>({ products: 0, blog_posts: 0, services: 0, testimonials: 0, projects: 0 });
  const { language } = useLanguage();
  const t = translations[language].adminDashboard;
  const { setPageTitle } = useAdmin();

  const fetchCounts = useCallback(async () => {
    const { count: products_count } = await supabase.from('products').select('id', { count: 'exact', head: true });
    const { count: blog_posts_count } = await supabase.from('blog_posts').select('id', { count: 'exact', head: true });
    const { count: services_count } = await supabase.from('services').select('id', { count: 'exact', head: true });
    const { count: testimonials_count } = await supabase.from('testimonials').select('id', { count: 'exact', head: true });
    const { count: projects_count } = await supabase.from('projects').select('id', { count: 'exact', head: true });

    setCounts({
        products: products_count ?? 0,
        blog_posts: blog_posts_count ?? 0,
        services: services_count ?? 0,
        testimonials: testimonials_count ?? 0,
        projects: projects_count ?? 0,
    });
  }, []);

  useEffect(() => {
    setPageTitle(t.title);
  }, [language, setPageTitle, t.title]);

  useEffect(() => {
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.push("/admin/login");
      } else {
        setUserEmail(user.email || null);
        await fetchCounts();
        setLoading(false);
      }
    };
    checkUser();
  }, [router, fetchCounts]);

  useEffect(() => {
      setCurrentDate(new Date());
      const timer = setInterval(() => {
        setCurrentDate(new Date());
      }, 60000); // Update every minute
      return () => clearInterval(timer);
  }, []);
  
  if (loading) {
      return (
         <div className="p-4 sm:p-6 md:p-8 space-y-8">
            <Skeleton className="h-40 w-full" />
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
                <Skeleton className="h-32 w-full" />
                <Skeleton className="h-32 w-full" />
                <Skeleton className="h-32 w-full" />
                <Skeleton className="h-32 w-full" />
                <Skeleton className="h-32 w-full" />
            </div>
             <div className="grid gap-6 md:grid-cols-2">
                <Skeleton className="h-56 w-full" />
                <Skeleton className="h-56 w-full" />
            </div>
        </div>
      );
  }

  const quickTools = [
      { href: "/admin/projects", label: t.quickTools.projects, icon: Briefcase },
      { href: "/admin/products", label: t.quickTools.products, icon: ShoppingBag },
      { href: "/admin/blog", label: t.quickTools.blog, icon: Newspaper },
  ]

  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-8">
        <Card className="bg-secondary border-none">
            <CardContent className="p-6">
                <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                    <div>
                        <h2 className="text-2xl font-bold text-primary">{t.welcome.title}, {userEmail}!</h2>
                        <p className="text-muted-foreground">{t.welcome.subtitle}</p>
                    </div>
                    {currentDate && (
                    <div className="text-sm text-muted-foreground font-medium shrink-0">
                       {language === 'BG' ? format(currentDate, "PPPP, HH:mm", { locale: bg }) : format(currentDate, "PPPP, HH:mm")}
                    </div>
                    )}
                </div>
            </CardContent>
        </Card>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {t.projects}
            </CardTitle>
            <Briefcase className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{counts.projects}</div>
            <p className="text-xs text-muted-foreground">
              {t.totalProjects}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {t.products}
            </CardTitle>
            <ShoppingBag className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{counts.products}</div>
            <p className="text-xs text-muted-foreground">
              {t.totalProducts}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {t.blogPosts}
            </CardTitle>
            <Newspaper className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{counts.blog_posts}</div>
             <p className="text-xs text-muted-foreground">
              {t.totalPosts}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t.services}</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{counts.services}</div>
             <p className="text-xs text-muted-foreground">
              {t.servicesOffered}
            </p>
          </CardContent>
        </Card>
         <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t.testimonials}</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{counts.testimonials}</div>
             <p className="text-xs text-muted-foreground">
              {t.customerTestimonials}
            </p>
          </CardContent>
        </Card>
      </div>

       <div className="grid gap-6 md:grid-cols-2">
            <Card>
                <CardHeader>
                    <CardTitle>{t.quickTools.title}</CardTitle>
                </CardHeader>
                <CardContent className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {quickTools.map(tool => {
                        const Icon = tool.icon;
                        return (
                            <Button asChild key={tool.href} variant="outline" className="h-14">
                                <Link href={tool.href}>
                                    <Icon className="mr-2 h-5 w-5" />
                                    <span className="font-semibold">{tool.label}</span>
                                </Link>
                            </Button>
                        )
                    })}
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle>{t.recentActivity}</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">{t.noRecentActivity}</p>
                </CardContent>
            </Card>
       </div>
    </div>
  );
}

    