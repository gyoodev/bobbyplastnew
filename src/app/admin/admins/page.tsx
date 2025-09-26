
"use client";

import { useState, useEffect, useCallback } from "react";
import { useAdmin } from "@/context/admin-context";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Edit, PlusCircle, Trash, Shield } from "lucide-react";
import type { AdminUser, UserRole } from "@/lib/types";
import { firestore } from "@/lib/firebase/client";
import { collection, getDocs, doc, setDoc, deleteDoc } from "firebase/firestore";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";


export default function AdminsPage() {
    const { setPageTitle } = useAdmin();
    const { language } = useLanguage();
    const t = translations[language].adminAdmins;
    const { toast } = useToast();
    const [users, setUsers] = useState<AdminUser[]>([]);
    const [loading, setLoading] = useState(true);

    const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
    const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
    const [selectedUser, setSelectedUser] = useState<AdminUser | null>(null);
    
    useEffect(() => {
        setPageTitle(t.title);
    }, [language, setPageTitle, t.title]);
    
    const fetchUsers = useCallback(async () => {
        setLoading(true);
        try {
            const querySnapshot = await getDocs(collection(firestore, "admins"));
            const usersData = querySnapshot.docs.map(doc => {
                const data = doc.data();
                let role: AdminUser['role'] = null;
                if (data.is_developer) role = 'Developer';
                else if (data.is_admin) role = 'Admin';
                
                return {
                    uid: doc.id,
                    email: data.email,
                    role: role,
                }
            });
            setUsers(usersData);
        } catch (error: any) {
            toast({ variant: 'destructive', title: t.toasts.fetchError, description: error.message });
        } finally {
            setLoading(false);
        }
    }, [toast, t.toasts.fetchError]);

    useEffect(() => {
        fetchUsers();
    }, [fetchUsers]);
    
    const handleEditRole = (user: AdminUser) => {
        setSelectedUser(user);
        setIsEditDialogOpen(true);
    };

    const handleDeleteUser = async (uid: string) => {
        if (!window.confirm("Are you sure you want to delete this user's admin rights? This cannot be undone.")) return;
        try {
            await deleteDoc(doc(firestore, "admins", uid));
            toast({ title: "User role deleted" });
            fetchUsers();
        } catch (error: any) {
            toast({ variant: 'destructive', title: "Error", description: error.message });
        }
    }


    if (loading) {
        return (
            <div className="p-4 sm:p-6 md:p-8 space-y-4">
                <div className="flex justify-end mb-4">
                    <Skeleton className="h-10 w-32" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[...Array(3)].map((_, i) => (
                        <Card key={i}>
                            <CardHeader>
                                <Skeleton className="h-5 w-2/3" />
                                <Skeleton className="h-4 w-1/4" />
                            </CardHeader>
                            <CardFooter>
                                <Skeleton className="h-9 w-20" />
                                <Skeleton className="h-9 w-20 ml-2" />
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            </div>
        )
    }

    return (
        <div className="p-4 sm:p-6 md:p-8">
            <div className="mb-6">
                <h1 className="text-2xl font-bold">{t.title}</h1>
                <p className="text-muted-foreground">{t.description}</p>
            </div>
            
            <div className="flex justify-end mb-6">
                 <Button onClick={() => setIsAddDialogOpen(true)}>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    {t.add}
                </Button>
            </div>

            {users.length === 0 ? (
                <div className="text-center py-16">
                    <Shield className="mx-auto h-12 w-12 text-muted-foreground" />
                    <h3 className="mt-4 text-lg font-medium">{t.noUsers}</h3>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {users.map(user => (
                        <Card key={user.uid} className="flex flex-col">
                            <CardHeader className="flex-grow">
                                <CardTitle className="text-lg break-words">{user.email}</CardTitle>
                                {user.role && (
                                    <Badge 
                                        variant={user.role === 'Developer' ? 'default' : 'secondary'}
                                        className="w-fit"
                                    >
                                        {t.roles[user.role]}
                                    </Badge>
                                )}
                            </CardHeader>
                            <CardFooter className="bg-muted/50 p-4 border-t flex-wrap gap-2">
                                <Button variant="outline" size="sm" onClick={() => handleEditRole(user)} disabled={user.role === 'Developer'} className="flex-1 min-w-[120px]">
                                    <Edit className="mr-2 h-4 w-4"/>
                                    {t.actions.edit}
                                </Button>
                                <Button variant="destructive" size="sm" onClick={() => handleDeleteUser(user.uid)} disabled={user.role === 'Developer'} className="flex-1 min-w-[120px]">
                                    <Trash className="mr-2 h-4 w-4" />
                                    {t.actions.delete}
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            )}
            
            {selectedUser && (
                <EditRoleDialog 
                    user={selectedUser}
                    isOpen={isEditDialogOpen}
                    setIsOpen={setIsEditDialogOpen}
                    onRoleChange={fetchUsers}
                />
            )}
             <AddAdminDialog
                isOpen={isAddDialogOpen}
                setIsOpen={setIsAddDialogOpen}
                onAdminAdded={fetchUsers}
             />
        </div>
    );
}


type EditRoleDialogProps = {
    user: AdminUser;
    isOpen: boolean;
    setIsOpen: (open: boolean) => void;
    onRoleChange: () => void;
}

const EditRoleDialog = ({ user, isOpen, setIsOpen, onRoleChange }: EditRoleDialogProps) => {
    const { language } = useLanguage();
    const t = translations[language].adminAdmins.dialog;
    const { toast } = useToast();
    const [newRole, setNewRole] = useState<UserRole | 'None'>(user.role || 'None');
    const [isSaving, setIsSaving] = useState(false);

    const handleSave = async () => {
        setIsSaving(true);
        try {
            const adminRef = doc(firestore, "admins", user.uid);

            if (newRole === 'None') {
                await deleteDoc(adminRef);
            } else {
                const data: { is_admin: boolean; is_developer: boolean; email: string | undefined } = {
                    is_admin: newRole === 'Admin' || newRole === 'Developer',
                    is_developer: newRole === 'Developer',
                    email: user.email,
                };
                await setDoc(adminRef, data, { merge: true });
            }

            toast({ title: t.toasts.success });
            onRoleChange();
            setIsOpen(false);
        } catch (error: any) {
            toast({ variant: 'destructive', title: t.toasts.error, description: error.message });
        } finally {
            setIsSaving(false);
        }
    }

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>{t.title}</DialogTitle>
                    <DialogDescription>{t.description}</DialogDescription>
                </DialogHeader>
                <div className="py-4 space-y-4">
                    <p><strong>{t.email}:</strong> {user.email}</p>
                    <div className="space-y-2">
                        <Label htmlFor="role-select">{t.role}</Label>
                         <Select onValueChange={(value) => setNewRole(value as UserRole | 'None')} defaultValue={newRole}>
                            <SelectTrigger id="role-select">
                                <SelectValue placeholder={t.selectRolePlaceholder} />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="Developer">{t.roles.Developer}</SelectItem>
                                <SelectItem value="Admin">{t.roles.Admin}</SelectItem>
                                <SelectItem value="None">{t.roles.None}</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={() => setIsOpen(false)}>{t.cancel}</Button>
                    <Button onClick={handleSave} disabled={isSaving}>
                        {isSaving ? t.saving : t.save}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

const AddAdminDialog = ({ isOpen, setIsOpen, onAdminAdded }: {isOpen: boolean, setIsOpen: (open: boolean) => void, onAdminAdded: () => void}) => {
    const t = translations.EN.adminAdmins.addDialog;
    const { toast } = useToast();
    const [uid, setUid] = useState('');
    const [email, setEmail] = useState('');
    const [role, setRole] = useState<UserRole>('Admin');
    const [isSaving, setIsSaving] = useState(false);

    const handleSave = async () => {
        if (!uid || !email) {
            toast({ variant: 'destructive', title: "Error", description: "UID and Email are required." });
            return;
        }
        setIsSaving(true);
        try {
            const adminRef = doc(firestore, "admins", uid);
            const data = {
                email: email,
                is_admin: role === 'Admin' || role === 'Developer',
                is_developer: role === 'Developer',
            };
            await setDoc(adminRef, data);
            toast({ title: t.success });
            onAdminAdded();
            setIsOpen(false);
            setUid('');
            setEmail('');
            setRole('Admin');
        } catch (error: any) {
            toast({ variant: 'destructive', title: t.error, description: error.message });
        } finally {
            setIsSaving(false);
        }
    }

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>{t.title}</DialogTitle>
                    <DialogDescription>{t.description}</DialogDescription>
                </DialogHeader>
                <div className="py-4 space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="uid">{t.uid}</Label>
                        <Input id="uid" value={uid} onChange={e => setUid(e.target.value)} placeholder="User ID from their profile" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="email">{t.email}</Label>
                        <Input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="user@example.com" />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="role-select-add">{t.role}</Label>
                         <Select onValueChange={(value) => setRole(value as UserRole)} defaultValue={role}>
                            <SelectTrigger id="role-select-add">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="Developer">Developer</SelectItem>
                                <SelectItem value="Admin">Admin</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
                 <DialogFooter>
                    <Button variant="outline" onClick={() => setIsOpen(false)}>{t.cancel}</Button>
                    <Button onClick={handleSave} disabled={isSaving}>
                        {isSaving ? t.saving : t.save}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
