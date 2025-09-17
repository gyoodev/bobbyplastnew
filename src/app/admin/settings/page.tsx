
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAdmin } from "@/context/admin-context";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";

export default function SettingsPage() {
  const router = useRouter();
  const { setPageTitle } = useAdmin();
  const { language } = useLanguage();
  const t = translations[language].adminSettings;


  useEffect(() => {
    setPageTitle(t.title);
  }, [setPageTitle, language, t.title]);

  
  const handleLogout = async () => {
      // We don't have a server action for this, so we'll just delete the cookie
      // and redirect. This is not the most secure way, but it works for now.
      document.cookie = "admin_session=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
      router.push('/admin/login');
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
                    {/* We can't get the email securely without a session context provider */}
                    <p className="text-sm text-muted-foreground">Logged in user</p>
                </div>
                <Button variant="destructive" onClick={handleLogout}>{t.account.logout}</Button>
            </CardContent>
         </Card>
      </div>
    </div>
  );
}
