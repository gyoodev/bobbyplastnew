
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAdmin } from "@/context/admin-context";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";

export default function SettingsPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const { setPageTitle } = useAdmin();
  const { language } = useLanguage();
  const t = translations[language].adminSettings;


  useEffect(() => {
    setPageTitle(t.title);
  }, [setPageTitle, language, t.title]);

  useEffect(() => {
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.push("/admin/login");
      } else {
        setUserEmail(user.email || null);
        setLoading(false);
      }
    };
    checkUser();
  }, [router]);
  
  const handleLogout = async () => {
      await supabase.auth.signOut();
      router.push('/admin/login');
  }

  if (loading) {
      return <div className="p-4 sm:p-6 md:p-8">Loading...</div>
  }

  return (
    <div className="p-4 sm:p-6 md:p-8">
      <div className="grid gap-6 max-w-2xl">
         <Card>
            <CardHeader>
                <CardTitle>{t.account.title}</CardTitle>
                <CardDescription>{t.account.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div>
                    <p className="text-sm font-medium">{t.account.email}</p>
                    <p className="text-sm text-muted-foreground">{userEmail}</p>
                </div>
                <Button variant="destructive" onClick={handleLogout}>{t.account.logout}</Button>
            </CardContent>
         </Card>
      </div>
    </div>
  );
}
