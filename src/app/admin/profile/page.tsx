
"use client";

import { useEffect, useState } from "react";
import { useAdmin } from "@/context/admin-context";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { auth, firestore } from "@/lib/firebase/client";
import { onAuthStateChanged, type User, sendPasswordResetEmail } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import type { UserRole } from "@/lib/types";

export default function ProfilePage() {
    const { setPageTitle } = useAdmin();
    const { language } = useLanguage();
    const t = translations[language].adminProfile;
    const [user, setUser] = useState<User | null>(null);
    const [userRole, setUserRole] = useState<UserRole | null>(null);
    const [loading, setLoading] = useState(true);
    const { toast } = useToast();

    useEffect(() => {
        setPageTitle(t.title);
    }, [setPageTitle, language, t.title]);
    
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
            if (currentUser) {
                setUser(currentUser);
                try {
                    // Fetch role from Firestore instead of custom claims
                    const adminDocRef = doc(firestore, "admins", currentUser.uid);
                    const adminDocSnap = await getDoc(adminDocRef);

                    if (adminDocSnap.exists()) {
                        const adminData = adminDocSnap.data();
                        if (adminData.is_developer) {
                            setUserRole('Developer');
                        } else if (adminData.is_admin) {
                            setUserRole('Admin');
                        } else {
                            setUserRole(null);
                        }
                    } else {
                        setUserRole(null);
                    }
                } catch (error) {
                    console.error("Error fetching user role from Firestore:", error);
                    setUserRole(null);
                    toast({ variant: "destructive", title: "Error", description: "Could not fetch user role." });
                }
            } else {
                setUser(null);
                setUserRole(null);
            }
            setLoading(false);
        });
        return () => unsubscribe();
    }, [toast]);

    const handlePasswordReset = async () => {
        if (user && user.email) {
            try {
                await sendPasswordResetEmail(auth, user.email);
                toast({
                    title: t.toasts.resetEmailSentTitle,
                    description: t.toasts.resetEmailSentDesc,
                });
            } catch (error: any) {
                 toast({
                    variant: "destructive",
                    title: t.toasts.resetEmailErrorTitle,
                    description: error.message,
                });
            }
        }
    };

    if (loading) {
        return (
            <div className="p-4 sm:p-6 md:p-8">
                <Card className="max-w-2xl mx-auto">
                    <CardHeader>
                        <Skeleton className="h-8 w-1/3" />
                        <Skeleton className="h-4 w-2/3" />
                    </CardHeader>
                    <CardContent className="space-y-6 pt-6">
                        <div className="space-y-2">
                           <Skeleton className="h-4 w-16" />
                           <Skeleton className="h-10 w-full" />
                        </div>
                        <div className="space-y-2">
                           <Skeleton className="h-4 w-16" />
                           <Skeleton className="h-10 w-full" />
                        </div>
                         <div className="space-y-2">
                           <Skeleton className="h-4 w-16" />
                           <Skeleton className="h-10 w-full" />
                        </div>
                    </CardContent>
                    <CardFooter>
                         <Skeleton className="h-10 w-48" />
                    </CardFooter>
                </Card>
            </div>
        )
    }

    return (
        <div className="p-4 sm:p-6 md:p-8">
            <Card className="max-w-2xl mx-auto">
                <CardHeader>
                    <CardTitle>{t.cardTitle}</CardTitle>
                    <CardDescription>{t.cardDescription}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="email">{t.emailLabel}</Label>
                        <Input id="email" value={user?.email || "N/A"} readOnly />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="role">{t.roleLabel}</Label>
                        <Input id="role" value={userRole ? translations[language].adminAdmins.roles[userRole] : translations[language].adminAdmins.roles.None} readOnly />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="uid">{t.uidLabel}</Label>
                        <Input id="uid" value={user?.uid || "N/A"} readOnly />
                    </div>
                </CardContent>
                <CardFooter>
                    <Button onClick={handlePasswordReset} disabled={!user?.email}>
                        {t.resetPasswordButton}
                    </Button>
                </CardFooter>
            </Card>
        </div>
    );
}
