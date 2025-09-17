
"use client";

import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MoreHorizontal, PlusCircle, Trash, Edit } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { supabase } from "@/lib/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import { useAdmin } from "@/context/admin-context";

type AdminUser = {
  id: string;
  email: string;
  password_hash?: string;
};

export default function AdminsPage() {
  const { language } = useLanguage();
  const t = translations[language].adminUsers;
  const [admins, setAdmins] = useState<AdminUser[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [currentAdmin, setCurrentAdmin] = useState<AdminUser | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();
  const { setPageTitle } = useAdmin();

  useEffect(() => {
    setPageTitle(t.title);
  }, [language, setPageTitle, t.title]);

  const fetchAdmins = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('admins')
      .select('id, email')
      .order('email', { ascending: true });

    if (error) {
      toast({ variant: 'destructive', title: t.toasts.fetchError, description: error.message });
      setLoading(false);
      return;
    }
    
    setAdmins(data as AdminUser[]);
    setLoading(false);
  }, [toast, t]);

  useEffect(() => {
    fetchAdmins();
  }, [fetchAdmins]);

  const handleDelete = async (id: string) => {
    // Prevent deleting the last admin
    if (admins.length <= 1) {
        toast({ variant: 'destructive', title: "Cannot delete last admin", description: "You must have at least one admin user." });
        return;
    }
    const { error } = await supabase.from('admins').delete().eq('id', id);
    if (error) {
      toast({ variant: 'destructive', title: t.toasts.deleteError, description: error.message });
    } else {
      toast({ title: t.toasts.deleteSuccess });
      fetchAdmins();
    }
  };
  
  const handleSave = async (adminData: Omit<AdminUser, 'id'>, id?: string) => {
    let dataToSave: any = { email: adminData.email };

    // Only include password if it's provided
    if (adminData.password_hash) {
      // In a real app, you would hash the password here using a library like bcrypt
      // For now, we save it as plain text. This is NOT secure.
      dataToSave.password_hash = adminData.password_hash;
    }

    const query = id
      ? supabase.from('admins').update(dataToSave).eq('id', id)
      : supabase.from('admins').insert(dataToSave);

    const { error } = await query;

    if (error) {
      toast({ variant: 'destructive', title: t.toasts.saveError, description: error.message });
    } else {
      toast({ title: t.toasts.saveSuccess });
      fetchAdmins();
      setIsDialogOpen(false);
      setCurrentAdmin(null);
    }
  };

  const openDialog = (admin?: AdminUser) => {
    setCurrentAdmin(admin || null);
    setIsDialogOpen(true);
  };

  if (loading) {
    return (
        <div className="p-4 sm:p-6 md:p-8">
            <div className="flex items-center justify-end mb-6">
                <Skeleton className="h-10 w-36" />
            </div>
            <Card>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead><Skeleton className="h-5 w-2/3" /></TableHead>
                                <TableHead className="w-[50px]"></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {[...Array(2)].map((_, i) => (
                                <TableRow key={i}>
                                    <TableCell><Skeleton className="h-5 w-full" /></TableCell>
                                    <TableCell><Skeleton className="h-8 w-8 rounded-full" /></TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    )
  }

  return (
    <div className="p-4 sm:p-6 md:p-8">
      <div className="flex items-center justify-end mb-6">
        <Button onClick={() => openDialog()}>
          <PlusCircle className="mr-2 h-4 w-4" /> {t.add}
        </Button>
      </div>
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t.table.email}</TableHead>
                <TableHead className="w-[50px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {admins.map((admin) => (
                <TableRow key={admin.id}>
                  <TableCell className="font-medium">{admin.email}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <span className="sr-only">Open menu</span>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => openDialog(admin)}>
                          <Edit className="mr-2 h-4 w-4" /> {t.actions.edit}
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleDelete(admin.id)} className="text-destructive">
                          <Trash className="mr-2 h-4 w-4" /> {t.actions.delete}
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      
      <AdminDialog 
        isOpen={isDialogOpen}
        setIsOpen={setIsDialogOpen}
        onSave={handleSave}
        admin={currentAdmin}
      />
    </div>
  );
}


type AdminDialogProps = {
    isOpen: boolean;
    setIsOpen: (open: boolean) => void;
    onSave: (data: Omit<AdminUser, 'id'>, id?:string) => void;
    admin: AdminUser | null;
}

const AdminDialog = ({ isOpen, setIsOpen, onSave, admin }: AdminDialogProps) => {
    const { language } = useLanguage();
    const t = translations[language].adminUsers.dialog;

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    useEffect(() => {
        if(admin) {
            setEmail(admin.email);
            setPassword("");
        } else {
            setEmail("");
            setPassword("");
        }
    }, [admin, isOpen]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const data: Omit<AdminUser, 'id'> = { email };
        if (password) {
            data.password_hash = password;
        }
        onSave(data, admin?.id);
    }
    
    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>{admin ? t.editTitle : t.addTitle}</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="email" className="text-right">{t.labels.email}</Label>
                        <Input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} className="col-span-3" required />
                    </div>
                     <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="password" className="text-right">{t.labels.password}</Label>
                        <Input id="password" type="password" value={password} onChange={e => setPassword(e.target.value)} className="col-span-3" placeholder={admin ? t.placeholders.password : ""} required={!admin} />
                    </div>
                    <div className="flex justify-end pt-4">
                        <Button type="submit">{t.save}</Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    )
}
