
"use client";

import { useState, useEffect, useCallback } from "react";
import { useAdmin } from "@/context/admin-context";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Edit } from "lucide-react";
import type { AdminUser, UserRole } from "@/lib/types";
import { auth } from "@/lib/firebase/client";

export default function AdminsPage() {
    const { setPageTitle } = useAdmin();
    const { language } = useLanguage();
    const t = translations[language].adminAdmins;
    const { toast } = useToast();
    const [users, setUsers] = useState<AdminUser[]>([]);
    const [loading, setLoading] = useState(true);

    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [selectedUser, setSelectedUser] = useState<AdminUser | null>(null);
    
    useEffect(() => {
        setPageTitle(t.title);
    }, [language, setPageTitle, t.title]);
    
    const fetchUsers = useCallback(async () => {
        setLoading(true);
        try {
            const user = auth.currentUser;
            if (!user) throw new Error("Authentication required");
            const token = await user.getIdToken();

            const res = await fetch('/api/admin/users', {
                headers: { 'Authorization': `Bearer ${token}` }
            });

            if (!res.ok) {
                const errorData = await res.json();
                throw new Error(errorData.message || 'Failed to fetch users');
            }
            const data = await res.json();
            setUsers(data.users);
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
        setIsDialogOpen(true);
    };

    if (loading) {
        return (
            <div className="p-4 sm:p-6 md:p-8 space-y-4">
                <Card>
                    <CardHeader>
                        <Skeleton className="h-6 w-1/3" />
                        <Skeleton className="h-4 w-2/3" />
                    </CardHeader>
                    <CardContent>
                        {[...Array(3)].map((_, i) => (
                            <div key={i} className="flex justify-between items-center p-2 border-b">
                                <Skeleton className="h-5 w-1/2" />
                                <Skeleton className="h-8 w-24" />
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </div>
        )
    }

    return (
        <div className="p-4 sm:p-6 md:p-8">
            <Card>
                <CardHeader>
                    <CardTitle>{t.title}</CardTitle>
                    <CardDescription>{t.description}</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>{t.table.email}</TableHead>
                                <TableHead>{t.table.role}</TableHead>
                                <TableHead className="text-right">{t.table.actions}</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {users.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={3} className="text-center h-24">{t.noUsers}</TableCell>
                                </TableRow>
                            ) : (
                                users.map(user => (
                                    <TableRow key={user.uid}>
                                        <TableCell className="font-medium">{user.email}</TableCell>
                                        <TableCell>{user.role ? t.roles[user.role] : t.roles.None}</TableCell>
                                        <TableCell className="text-right">
                                            <Button variant="outline" size="sm" onClick={() => handleEditRole(user)}>
                                                <Edit className="mr-2 h-4 w-4"/>
                                                {t.actions.edit}
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            {selectedUser && (
                <EditRoleDialog 
                    user={selectedUser}
                    isOpen={isDialogOpen}
                    setIsOpen={setIsDialogOpen}
                    onRoleChange={fetchUsers}
                />
            )}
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
            const currentUser = auth.currentUser;
            if (!currentUser) throw new Error("Authentication required");
            const token = await currentUser.getIdToken();

            const res = await fetch('/api/admin/users/set-role', {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}` 
                },
                body: JSON.stringify({ uid: user.uid, role: newRole === 'None' ? null : newRole }),
            });

            if (!res.ok) {
                const errorData = await res.json();
                throw new Error(errorData.message || 'Failed to update role');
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
