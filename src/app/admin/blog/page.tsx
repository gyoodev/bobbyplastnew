"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { MoreHorizontal, PlusCircle, Trash2, Edit, Newspaper, Search, Calendar, ImageIcon, Eye } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { firestore } from "@/lib/firebase/client";
import { collection, getDocs, doc, deleteDoc, orderBy, query, Timestamp } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import type { BlogPost } from "@/lib/types";
import { format } from "date-fns";
import { bg as bgLocale, enUS as enLocale } from "date-fns/locale";
import { useAdmin } from "@/context/admin-context";

export default function BlogPage() {
  const { language } = useLanguage();
  const t = translations[language].adminBlog;
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const { toast } = useToast();
  const { setPageTitle } = useAdmin();

  useEffect(() => {
    setPageTitle(t.title);
  }, [language, setPageTitle, t.title]);

  const fetchPosts = useCallback(async () => {
    setLoading(true);
    try {
      const q = query(collection(firestore, "blog_posts"), orderBy("published_at", "desc"));
      const querySnapshot = await getDocs(q);
      const postsData = querySnapshot.docs.map(doc => {
        const data = doc.data();
        let pubDate = new Date().toISOString();
        if (data.published_at instanceof Timestamp) {
          pubDate = data.published_at.toDate().toISOString();
        } else if (data.published_at) {
          pubDate = new Date(data.published_at).toISOString();
        }
        return {
          id: doc.id,
          ...data,
          published_at: pubDate,
        } as BlogPost;
      });
      setPosts(postsData);
    } catch (error: any) {
      toast({ variant: 'destructive', title: t.toasts.fetchError, description: error.message });
    } finally {
      setLoading(false);
    }
  }, [toast, t]);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this post?")) return;
    try {
      await deleteDoc(doc(firestore, "blog_posts", id));
      toast({ title: t.toasts.deleteSuccess });
      fetchPosts();
    } catch (error: any) {
      toast({ variant: 'destructive', title: t.toasts.deleteError, description: error.message });
    }
  };

  const filteredPosts = useMemo(() => {
    if (!searchQuery.trim()) return posts;
    const query = searchQuery.toLowerCase();
    return posts.filter(post =>
      (post.title_bg && post.title_bg.toLowerCase().includes(query)) ||
      (post.title_en && post.title_en.toLowerCase().includes(query)) ||
      (post.preview_bg && post.preview_bg.toLowerCase().includes(query))
    );
  }, [posts, searchQuery]);

  if (loading) {
    return (
      <div className="p-4 sm:p-6 md:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="space-y-2">
            <Skeleton className="h-8 w-48" />
            <Skeleton className="h-4 w-64" />
          </div>
          <Skeleton className="h-10 w-36" />
        </div>
        <Card className="rounded-2xl border border-border/70 overflow-hidden">
          <CardContent className="p-0">
            <div className="p-4 border-b">
              <Skeleton className="h-10 w-full sm:w-72" />
            </div>
            <div className="p-4 space-y-4">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="flex items-center gap-4">
                  <Skeleton className="h-12 w-12 rounded-lg" />
                  <div className="space-y-2 flex-1">
                    <Skeleton className="h-4 w-1/3" />
                    <Skeleton className="h-3 w-1/4" />
                  </div>
                  <Skeleton className="h-8 w-8 rounded-md" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-3.5">
          <div className="p-2.5 rounded-xl bg-primary/10 text-primary border border-primary/20 shadow-xs">
            <Newspaper className="h-6 w-6" />
          </div>
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-2xl font-bold tracking-tight text-foreground">{t.title}</h1>
              <Badge variant="secondary" className="font-semibold text-xs px-2.5 py-0.5 rounded-full">
                {posts.length}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground mt-0.5">
              {language === 'BG' ? 'Публикувайте статии, полезни съвети и новини за дограма' : 'Publish articles, helpful guides, and company news'}
            </p>
          </div>
        </div>

        <Button asChild className="rounded-xl shadow-sm hover:shadow transition-all">
          <Link href="/admin/blog/new">
            <PlusCircle className="mr-2 h-4 w-4" /> {t.add}
          </Link>
        </Button>
      </div>

      {/* Main Table Card */}
      <Card className="rounded-2xl border border-border/70 bg-card/70 backdrop-blur-xs shadow-xs overflow-hidden">
        {/* Search Toolbar */}
        <div className="p-4 border-b border-border/60 bg-muted/20 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder={language === 'BG' ? "Търсене в блога..." : "Search articles..."}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 bg-background/80 rounded-xl border-border/60 focus-visible:ring-1"
            />
          </div>
          {searchQuery && (
            <p className="text-xs text-muted-foreground">
              {language === 'BG' ? `Намерени: ${filteredPosts.length}` : `Matches: ${filteredPosts.length}`}
            </p>
          )}
        </div>

        <CardContent className="p-0">
          {filteredPosts.length === 0 ? (
            <div className="text-center py-16 px-4">
              <div className="mx-auto w-12 h-12 rounded-2xl bg-muted/80 flex items-center justify-center text-muted-foreground mb-3">
                <Newspaper className="h-6 w-6" />
              </div>
              <h3 className="font-semibold text-base text-foreground mb-1">
                {searchQuery ? (language === 'BG' ? 'Няма намерени статии' : 'No matching articles') : t.noData}
              </h3>
              <p className="text-xs text-muted-foreground max-w-sm mx-auto mb-4">
                {searchQuery
                  ? (language === 'BG' ? 'Опитайте с друга ключова дума или изчистете търсенето.' : 'Try adjusting your search terms or clear the filter.')
                  : (language === 'BG' ? 'Напишете вашата първа публикация за блога.' : 'Get started by creating your first article.')}
              </p>
              {!searchQuery && (
                <Button asChild size="sm" variant="outline" className="rounded-xl">
                  <Link href="/admin/blog/new">
                    <PlusCircle className="mr-2 h-4 w-4" /> {t.add}
                  </Link>
                </Button>
              )}
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/40 hover:bg-muted/40 border-b border-border/60">
                  <TableHead className="w-[80px] text-[11px] font-bold uppercase tracking-wider text-muted-foreground/80">
                    {language === 'BG' ? 'Снимка' : 'Preview'}
                  </TableHead>
                  <TableHead className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground/80">
                    {t.table.titleBg}
                  </TableHead>
                  <TableHead className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground/80">
                    {t.table.published}
                  </TableHead>
                  <TableHead className="w-[100px] text-right text-[11px] font-bold uppercase tracking-wider text-muted-foreground/80">
                    {t.table.actions}
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPosts.map((post) => (
                  <TableRow key={post.id} className="hover:bg-muted/30 transition-colors border-b border-border/40">
                    <TableCell>
                      {post.image_url ? (
                        <div className="relative w-12 h-12 rounded-lg overflow-hidden ring-1 ring-border/50 bg-muted">
                          <Image
                            src={post.image_url}
                            alt={post.title_bg || "Blog preview"}
                            fill
                            className="object-cover"
                          />
                        </div>
                      ) : (
                        <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center text-muted-foreground ring-1 ring-border/50">
                          <ImageIcon className="h-5 w-5" />
                        </div>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="font-semibold text-foreground text-sm line-clamp-1">{post.title_bg}</div>
                      {post.preview_bg && (
                        <p className="text-xs text-muted-foreground line-clamp-1 mt-0.5">{post.preview_bg}</p>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Calendar className="h-3.5 w-3.5 text-primary/70" />
                        <span>
                          {format(new Date(post.published_at), "PPP", {
                            locale: language === 'BG' ? bgLocale : enLocale,
                          })}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0 rounded-lg hover:bg-muted">
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-40 rounded-xl">
                          <DropdownMenuItem asChild className="cursor-pointer">
                            <Link href={`/admin/blog/edit/${post.id}`}>
                              <Edit className="mr-2 h-4 w-4 text-muted-foreground" /> {t.actions.edit}
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => handleDelete(post.id)}
                            className="text-destructive focus:text-destructive cursor-pointer"
                          >
                            <Trash2 className="mr-2 h-4 w-4" /> {t.actions.delete}
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
