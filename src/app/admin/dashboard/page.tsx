
"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Newspaper, ShoppingBag, Star, Users, Briefcase, PlusCircle, Code, LogIn } from "lucide-react";
import { firestore } from "@/lib/firebase/client";
import { collection, getCountFromServer, query, orderBy, limit, getDocs, Timestamp } from "firebase/firestore";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { Skeleton } from "@/components/ui/skeleton";
import { useAdmin } from "@/context/admin-context";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { format, formatDistanceToNow } from "date-fns";
import { bg, enUS } from "date-fns/locale";
import type { AdminUser } from "@/lib/types";

type Counts = {
    products: number;
    blog_posts: number;
    services: number;
    testimonials: number;
    projects: number;
}

type RecentLogin = {
    email?: string;
    lastLogin: string;
}

export default function DashboardPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [currentDate, setCurrentDate] = useState<Date | null>(null);
  const [counts, setCounts] = useState<Counts>({ products: 0, blog_posts: 0, services: 0, testimonials: 0, projects: 0 });
  const [recentLogins, setRecentLogins] = useState<RecentLogin[]>([]);
  const { language } = useLanguage();
  const t = translations[language].adminDashboard;
  const { setPageTitle } = useAdmin();

  const fetchDashboardData = useCallback(async () => {
    try {
        const products_snapshot = getCountFromServer(collection(firestore, 'products'));
        const blog_posts_snapshot = getCountFromServer(collection(firestore, 'blog_posts'));
        const services_snapshot = getCountFromServer(collection(firestore, 'services'));
        const testimonials_snapshot = getCountFromServer(collection(firestore, 'testimonials'));
        const projects_snapshot = getCountFromServer(collection(firestore, 'projects'));
        
        const loginsQuery = query(collection(firestore, 'admins'), orderBy('lastLogin', 'desc'), limit(5));
        const logins_snapshot = getDocs(loginsQuery);

        const [productsSnap, blogPostsSnap, servicesSnap, testimonialsSnap, projectsSnap, loginsSnap] = await Promise.all([
            products_snapshot,
            blog_posts_snapshot,
            services_snapshot,
            testimonials_snapshot,
            projects_snapshot,
            logins_snapshot
        ]);

        setCounts({
            products: productsSnap.data().count,
            blog_posts: blogPostsSnap.data().count,
            services: servicesSnap.data().count,
            testimonials: testimonialsSnap.data().count,
            projects: projectsSnap.data().count,
        });

        const loginsData = loginsSnap.docs.map(doc => {
            const data = doc.data() as AdminUser & { lastLogin: Timestamp };
            return {
                email: data.email,
                lastLogin: data.lastLogin?.toDate().toISOString()
            }
        }).filter(login => login.lastLogin); // Filter out users who have never logged in
        setRecentLogins(loginsData);

    } catch (error) {
        console.error("Error fetching dashboard data:", error);
    }
  }, []);

  useEffect(() => {
    setPageTitle(t.title);
    fetchDashboardData();
    setLoading(false);
  }, [language, setPageTitle, t.title, fetchDashboardData]);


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
                        <h2 className="text-2xl font-bold text-primary">{t.welcome.title}!</h2>
                        <p className="text-muted-foreground">{t.welcome.subtitle}</p>
                        <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-2">
                            <Code size={14} />
                            <Link href="https://gkdev.org" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                                {t.welcome.developedBy}
                            </Link>
                        </div>
                    </div>
                    {currentDate && (
                    <div className="text-sm text-muted-foreground font-medium shrink-0">
                       {language === 'BG' ? format(currentDate, "PPPP, HH:mm", { locale: bg }) : format(currentDate, "PPPP, HH:mm", { locale: enUS })}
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
                    {recentLogins.length > 0 ? (
                        <div className="space-y-4">
                            {recentLogins.map((login, index) => (
                                <div key={index} className="flex items-center gap-4">
                                    <div className="p-2 bg-muted rounded-full">
                                        <LogIn className="h-4 w-4 text-muted-foreground" />
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-sm font-medium">{login.email || 'Unknown User'}</p>
                                        <p className="text-xs text-muted-foreground">
                                          {formatDistanceToNow(new Date(login.lastLogin), { addSuffix: true, locale: language === 'BG' ? bg : enUS })}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-muted-foreground">{t.noRecentActivity}</p>
                    )}
                </CardContent>
            </Card>
       </div>
    </div>
  );
}
