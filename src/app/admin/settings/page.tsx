
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAdmin } from "@/context/admin-context";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { onAuthStateChanged, signOut, type User } from "firebase/auth";
import { auth } from "@/lib/firebase/client";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";

export default function SettingsPage() {
  const router = useRouter();
  const { setPageTitle } = useAdmin();
  const { language } = useLanguage();
  const t = translations[language].adminSettings;
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    setPageTitle(t.title);
  }, [setPageTitle, language, t.title]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.push('/admin/login');
    } catch (error: any) {
      console.error("Error signing out: ", error);
      toast({ variant: 'destructive', title: 'Logout Failed', description: error.message });
    }
  };

  return (
    <div className="p-4 sm:p-6 md:p-8">
      <div className="grid gap-6 max-w-2xl">
         <Card>
            <CardHeader>
                <CardTitle>{t.account.title}</CardTitle>
                <CardDescription>{t.account.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                {loading ? (
                  <div className="space-y-4">
                    <div className="space-y-2">
                       <Skeleton className="h-4 w-12" />
                       <Skeleton className="h-5 w-48" />
                    </div>
                     <div className="space-y-2">
                       <Skeleton className="h-4 w-8" />
                       <Skeleton className="h-5 w-64" />
                    </div>
                  </div>
                ) : user ? (
                  <>
                    <div>
                        <p className="text-sm font-medium">{t.account.email}</p>
                        <p className="text-sm text-muted-foreground">{user.email}</p>
                    </div>
                    <div>
                        <p className="text-sm font-medium">User ID</p>
                        <p className="text-sm text-muted-foreground select-all">{user.uid}</p>
                    </div>
                  </>
                ) : (
                  <p>No user logged in.</p>
                )}
                <Button variant="destructive" onClick={handleLogout}>{t.account.logout}</Button>
            </CardContent>
         </Card>
      </div>
    </div>
  );
}
