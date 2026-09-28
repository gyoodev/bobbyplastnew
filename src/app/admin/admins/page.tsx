"use client";

import { useState, useEffect, useCallback } from "react";
import { useAdmin } from "@/context/admin-context";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Edit, PlusCircle, Trash2, ShieldCheck, Shield, UserCheck, Copy, Check } from "lucide-react";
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
  const [copiedUid, setCopiedUid] = useState<string | null>(null);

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
        };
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
  };

  const handleCopyUid = (uid: string) => {
    navigator.clipboard.writeText(uid);
    setCopiedUid(uid);
    setTimeout(() => setCopiedUid(null), 2000);
    toast({ title: "UID copied to clipboard" });
  };

  if (loading) {
    return (
      <div className="p-4 sm:p-6 md:p-8 space-y-6 max-w-6xl mx-auto">
        <div className="flex justify-between items-center">
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-10 w-36" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <Skeleton key={i} className="h-52 w-full rounded-2xl" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-8 max-w-6xl mx-auto">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-3.5">
          <div className="p-2.5 rounded-xl bg-primary/10 text-primary border border-primary/20 shadow-xs">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-2xl font-bold tracking-tight text-foreground">{t.title}</h1>
              <Badge variant="secondary" className="font-semibold text-xs px-2.5 py-0.5 rounded-full">
                {users.length}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground mt-0.5">{t.description}</p>
          </div>
        </div>

        <Button
          onClick={() => setIsAddDialogOpen(true)}
          className="rounded-xl shadow-sm hover:shadow transition-all gap-2"
        >
          <PlusCircle className="h-4 w-4" />
          <span>{t.add}</span>
        </Button>
      </div>

      {/* Admin Cards Grid */}
      {users.length === 0 ? (
        <Card className="rounded-2xl border border-border/70 p-16 text-center">
          <Shield className="mx-auto h-12 w-12 text-muted-foreground mb-3" />
          <h3 className="text-lg font-semibold text-foreground">{t.noUsers}</h3>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {users.map((user) => (
            <Card
              key={user.uid}
              className="rounded-2xl border border-border/70 bg-card/70 backdrop-blur-xs shadow-xs overflow-hidden flex flex-col justify-between hover:border-primary/40 transition-colors"
            >
              <CardHeader className="p-6 pb-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm ring-1 ring-primary/20 shrink-0">
                      {user.email ? user.email.charAt(0).toUpperCase() : "A"}
                    </div>
                    <div>
                      <CardTitle className="text-sm font-bold text-foreground break-all">
                        {user.email || "No email"}
                      </CardTitle>
                      <div className="flex items-center gap-1.5 mt-1">
                        <span className="font-mono text-[10px] text-muted-foreground truncate max-w-[120px]">
                          {user.uid}
                        </span>
                        <button
                          onClick={() => handleCopyUid(user.uid)}
                          className="text-muted-foreground hover:text-foreground transition-colors"
                          title="Copy UID"
                        >
                          {copiedUid === user.uid ? (
                            <Check className="h-3 w-3 text-emerald-500" />
                          ) : (
                            <Copy className="h-3 w-3" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>

                  {user.role && (
                    <Badge
                      variant={user.role === 'Developer' ? 'default' : 'secondary'}
                      className="text-[11px] font-semibold shrink-0"
                    >
                      {t.roles[user.role]}
                    </Badge>
                  )}
                </div>
              </CardHeader>

              <CardFooter className="bg-muted/30 px-6 py-3 border-t border-border/60 flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleEditRole(user)}
                  disabled={user.role === 'Developer'}
                  className="flex-1 rounded-xl text-xs h-8"
                >
                  <Edit className="mr-1.5 h-3.5 w-3.5 text-muted-foreground" />
                  {t.actions.edit}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleDeleteUser(user.uid)}
                  disabled={user.role === 'Developer'}
                  className="rounded-xl text-xs h-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span className="sr-only">{t.actions.delete}</span>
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
};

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
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[460px] rounded-2xl p-6">
        <DialogHeader>
          <DialogTitle className="text-lg font-bold">{t.title}</DialogTitle>
          <DialogDescription className="text-xs">{t.description}</DialogDescription>
        </DialogHeader>
        <div className="py-4 space-y-4">
          <div className="p-3 bg-muted/40 rounded-xl text-xs space-y-1">
            <span className="text-muted-foreground">{t.email}:</span>
            <div className="font-semibold text-foreground text-sm">{user.email}</div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="role-select" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              {t.role}
            </Label>
            <Select onValueChange={(value) => setNewRole(value as UserRole | 'None')} defaultValue={newRole}>
              <SelectTrigger id="role-select" className="rounded-xl">
                <SelectValue placeholder={t.selectRolePlaceholder} />
              </SelectTrigger>
              <SelectContent className="rounded-xl">
                <SelectItem value="Developer">{t.roles.Developer}</SelectItem>
                <SelectItem value="Admin">{t.roles.Admin}</SelectItem>
                <SelectItem value="None">{t.roles.None}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={() => setIsOpen(false)} className="rounded-xl">
            {t.cancel}
          </Button>
          <Button onClick={handleSave} disabled={isSaving} className="rounded-xl">
            {isSaving ? t.saving : t.save}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

const AddAdminDialog = ({
  isOpen,
  setIsOpen,
  onAdminAdded,
}: {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  onAdminAdded: () => void;
}) => {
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
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[460px] rounded-2xl p-6">
        <DialogHeader>
          <DialogTitle className="text-lg font-bold">{t.title}</DialogTitle>
          <DialogDescription className="text-xs">{t.description}</DialogDescription>
        </DialogHeader>
        <div className="py-4 space-y-4">
          <div className="space-y-2">
            <Label htmlFor="uid" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              {t.uid}
            </Label>
            <Input
              id="uid"
              value={uid}
              onChange={e => setUid(e.target.value)}
              placeholder="e.g. Firebase Auth UID"
              className="rounded-xl font-mono text-xs"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              {t.email}
            </Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="admin@example.com"
              className="rounded-xl"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="role-select-add" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              {t.role}
            </Label>
            <Select onValueChange={(value) => setRole(value as UserRole)} defaultValue={role}>
              <SelectTrigger id="role-select-add" className="rounded-xl">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="rounded-xl">
                <SelectItem value="Developer">Developer</SelectItem>
                <SelectItem value="Admin">Admin</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={() => setIsOpen(false)} className="rounded-xl">
            {t.cancel}
          </Button>
          <Button onClick={handleSave} disabled={isSaving} className="rounded-xl">
            {isSaving ? t.saving : t.save}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
