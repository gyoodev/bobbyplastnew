
"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Newspaper, ShoppingBag, Star, Users } from "lucide-react";
import { supabase } from "@/lib/supabase/client";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { Skeleton } from "@/components/ui/skeleton";
import { useAdmin } from "@/context/admin-context";

type Counts = {
    products: number;
    blog_posts: number;
    services: number;
    testimonials: number;
}

export default function DashboardPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [counts, setCounts] = useState<Counts>({ products: 0, blog_posts: 0, services: 0, testimonials: 0 });
  const { language } = useLanguage();
  const t = translations[language].adminDashboard;
  const { setPageTitle } = useAdmin();

  const fetchCounts = useCallback(async () => {
    const { data: products, error: productsError } = await supabase.from('products').select('id', { count: 'exact', head: true });
    const { count: blog_posts_count } = await supabase.from('blog_posts').select('id', { count: 'exact', head: true });
    const { count: services_count } = await supabase.from('services').select('id', { count: 'exact', head: true });
    const { count: testimonials_count } = await supabase.from('testimonials').select('id', { count: 'exact', head: true });

    setCounts({
        products: products?.length ?? 0,
        blog_posts: blog_posts_count ?? 0,
        services: services_count ?? 0,
        testimonials: testimonials_count ?? 0,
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
        await fetchCounts();
        setLoading(false);
      }
    };
    checkUser();
  }, [router, fetchCounts]);
  
  if (loading) {
      return (
         <div className="p-4 sm:p-6 md:p-8">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <Skeleton className="h-32 w-full" />
                <Skeleton className="h-32 w-full" />
                <Skeleton className="h-32 w-full" />
                <Skeleton className="h-32 w-full" />
            </div>
            <div className="mt-8">
                <Skeleton className="h-8 w-60 mb-4" />
                <Skeleton className="h-24 w-full" />
            </div>
        </div>
      );
  }

  return (
    <div className="p-4 sm:p-6 md:p-8">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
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
       <div className="mt-8">
        <h2 className="text-2xl font-bold mb-4">{t.recentActivity}</h2>
        <Card>
          <CardContent className="p-6">
            <p className="text-muted-foreground">{t.noRecentActivity}</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
