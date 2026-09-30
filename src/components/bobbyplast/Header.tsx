"use client";

import * as React from "react";
import Link from "next/link";
import {
  Menu,
  X,
  Mail,
  Home,
  Rss,
  LayoutGrid,
  Wrench,
  Building,
  Calculator,
  User,
  Phone,
  Clock,
  Sparkles,
  ArrowRight,
  Sun,
  Moon,
  BookOpen,
} from "lucide-react";
import { usePathname } from 'next/navigation';
import type { NavLink as NavLinkType, Product, Service, SiteSettings } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import Logo from "@/components/bobbyplast/Logo";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useLanguage } from "@/context/language-context";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { firestore } from "@/lib/firebase/client";
import { collection, getDocs, doc, getDoc } from "firebase/firestore";
import OfferRequestDialog from "./OfferRequestDialog";
import LanguageSwitcher from "./LanguageSwitcher";
import { useTheme } from "next-themes";
import { useMounted } from "@/hooks/use-mounted";

const Header = () => {
  const [openMobileMenu, setOpenMobileMenu] = React.useState(false);
  const [isOfferDialogOpen, setIsOfferDialogOpen] = React.useState(false);
  const [navLinks, setNavLinks] = React.useState<NavLinkType[]>([]);
  const [settings, setSettings] = React.useState<SiteSettings | null>(null);
  const { language, t: dt } = useLanguage();
  const [scrolled, setScrolled] = React.useState(false);
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const mounted = useMounted();

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  React.useEffect(() => {
    const fetchNavLinks = async () => {
      try {
        const productSnapshot = await getDocs(collection(firestore, "products"));
        const products = productSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Product[];
        const productSubmenu: NavLinkType[] = products.map(product => ({
          title: { EN: product.title_en || product.title_bg, BG: product.title_bg },
          href: `/products/${product.id}`,
        }));

        const serviceSnapshot = await getDocs(collection(firestore, "services"));
        const services = serviceSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Service[];
        const serviceSubmenu: NavLinkType[] = services.map(service => ({
          title: { EN: service.title_en || service.title_bg, BG: service.title_bg },
          href: `/services/${service.id}`,
        }));

        const staticLinks: NavLinkType[] = [
          { title: { EN: 'Home', BG: 'Начало' }, href: '/', icon: Home },
          { title: { EN: 'About', BG: 'За нас' }, href: '/about', icon: User },
          {
            title: { EN: 'Products', BG: 'Продукти' },
            href: '#',
            icon: LayoutGrid,
            submenu: productSubmenu,
          },
          {
            title: { EN: 'Services', BG: 'Услуги' },
            href: '#',
            icon: Wrench,
            submenu: serviceSubmenu,
          },
          { title: { EN: 'Projects', BG: 'Проекти' }, href: '/projects', icon: Building },
          { title: { EN: 'Catalog', BG: 'Каталог' }, href: '/catalog', icon: BookOpen },
          { title: { EN: 'Blog', BG: 'Блог' }, href: '/blog', icon: Rss },
          { title: { EN: 'Contact', BG: 'Контакти' }, href: '/#contact', icon: Mail },
        ];
        setNavLinks(staticLinks);
      } catch (error) {
        console.error("Error fetching nav links:", error);
      }
    };

    const fetchSettings = async () => {
      try {
        const settingsRef = doc(firestore, 'site_settings', 'config');
        const docSnap = await getDoc(settingsRef);
        if (docSnap.exists()) {
          setSettings(docSnap.data() as SiteSettings);
        }
      } catch (error) {
        console.error("Error fetching site settings:", error);
      }
    };

    fetchNavLinks();
    fetchSettings();
  }, []);

  if (pathname.startsWith('/admin')) {
    return null;
  }

  const phone = settings?.contactPhone || "+359 888 123 456";
  const cleanPhone = phone.replace(/\s/g, '');

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "glass-header shadow-md py-0"
            : "bg-background/95 backdrop-blur-md border-b border-border/50 py-0"
        )}
      >
        {/* Top Micro-Bar (Desktop Only) */}
        <div className="hidden lg:block border-b border-border/40 bg-muted/40 py-1.5 text-xs text-muted-foreground transition-all">
          <div className="container mx-auto px-4 flex items-center justify-between">
            <div className="flex items-center gap-6">
              <span className="flex items-center gap-1.5 font-medium">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                {dt("Официален партньор: Schüco • Alumil • Rehau")}
              </span>
              <span className="hidden xl:flex items-center gap-1 text-muted-foreground/80">
                <Clock className="h-3.5 w-3.5 text-primary" />
                {dt("Пон - Петък: 08:30 - 18:00 ч.")}
              </span>
            </div>

            <div className="flex items-center gap-5">
              <a
                href={`tel:${cleanPhone}`}
                className="flex items-center gap-1.5 font-semibold text-foreground hover:text-primary transition-colors"
              >
                <Phone className="h-3.5 w-3.5 text-primary" />
                <span>{phone}</span>
              </a>
              <span className="text-border">|</span>
              <span className="text-[11px] text-muted-foreground">
                {dt("Гарантирано качество 25+ год.")}
              </span>
            </div>
          </div>
        </div>

        {/* Main Navigation Bar */}
        <div className="container mx-auto px-4">
          <div className="flex h-16 sm:h-20 items-center justify-between gap-4">
            {/* Logo */}
            <div className="flex items-center shrink-0">
              <Link href="/" className="relative flex items-center group transition-transform hover:scale-[1.02]">
                <Logo />
              </Link>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center justify-center flex-1 px-4">
              <DesktopNav navLinks={navLinks} />
            </div>

            {/* Right Action Cluster */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              {/* Theme Toggle */}
              {mounted && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                  className="rounded-full h-9 w-9 text-muted-foreground hover:text-foreground"
                  title={theme === 'dark' ? "Switch to light mode" : "Switch to dark mode"}
                >
                  {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
                  <span className="sr-only">Toggle theme</span>
                </Button>
              )}

              {/* Language Switcher */}
              <div className="hidden sm:block">
                <LanguageSwitcher variant="ghost" className="text-xs font-semibold rounded-full" />
              </div>

              {/* Calculator Quick Action */}
              {settings?.calculatorEnabled && (
                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className="hidden xl:inline-flex rounded-full border-border/80 hover:border-primary/50 text-xs font-semibold h-9 px-3.5"
                >
                  <Link href="/calculator">
                    <Calculator className="h-3.5 w-3.5 mr-1.5 text-primary" />
                    <span>{dt("Калкулатор")}</span>
                  </Link>
                </Button>
              )}

              {/* Primary Quote CTA Button */}
              <Button
                size="sm"
                onClick={() => setIsOfferDialogOpen(true)}
                className="rounded-full h-9 sm:h-10 px-4 sm:px-5 font-bold text-xs sm:text-sm shadow-sm hover:shadow-md transition-all gap-1.5 bg-gradient-to-r from-primary to-blue-600 hover:from-primary/95 hover:to-blue-600/95"
              >
                <Sparkles className="h-3.5 w-3.5 text-white/90" />
                <span>{dt("Поискай оферта")}</span>
              </Button>

              {/* Mobile Hamburger Button */}
              <div className="md:hidden">
                <Sheet open={openMobileMenu} onOpenChange={setOpenMobileMenu}>
                  <SheetTrigger asChild>
                    <Button variant="ghost" size="icon" className="rounded-xl h-10 w-10 text-primary">
                      <Menu className="h-6 w-6" />
                      <span className="sr-only">Open menu</span>
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="right" className="p-0 w-full max-w-sm flex flex-col rounded-l-3xl border-l border-border/70">
                    <SheetHeader className="p-5 border-b flex flex-row items-center justify-between">
                      <SheetTitle>
                        <Logo />
                      </SheetTitle>
                      <div className="flex items-center gap-2">
                        <LanguageSwitcher />
                        <SheetClose asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full bg-secondary">
                            <X className="h-4 w-4" />
                            <span className="sr-only">Close</span>
                          </Button>
                        </SheetClose>
                      </div>
                    </SheetHeader>
                    <MobileNav
                      navLinks={navLinks}
                      setOpen={setOpenMobileMenu}
                      onOpenOfferDialog={() => setIsOfferDialogOpen(true)}
                      calculatorEnabled={settings?.calculatorEnabled ?? false}
                    />
                  </SheetContent>
                </Sheet>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Offer Modal Dialog */}
      <OfferRequestDialog isOpen={isOfferDialogOpen} onOpenChange={setIsOfferDialogOpen} />
    </>
  );
};

const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a">
>(({ className, title, children, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <a
          ref={ref}
          className={cn(
            "group block select-none space-y-1 rounded-xl p-3 leading-none no-underline outline-none transition-colors hover:bg-muted/70 focus:bg-muted",
            className
          )}
          {...props}
        >
          <div className="text-sm font-semibold leading-none text-foreground group-hover:text-primary transition-colors flex items-center justify-between">
            <span>{title}</span>
            <ArrowRight className="h-3 w-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-primary" />
          </div>
          {children && (
            <p className="line-clamp-2 text-xs leading-snug text-muted-foreground mt-1">
              {children}
            </p>
          )}
        </a>
      </NavigationMenuLink>
    </li>
  );
});
ListItem.displayName = "ListItem";

const DesktopNav = ({ navLinks }: { navLinks: NavLinkType[] }) => {
  const { language, t: dt } = useLanguage();
  const pathname = usePathname();

  const getTitle = (titleObj: { EN?: string; BG: string; NL?: string }) => {
    if (language === 'BG') return titleObj.BG;
    if (language === 'NL') return titleObj.NL || dt(titleObj.BG);
    return titleObj.EN || dt(titleObj.BG);
  };

  return (
    <NavigationMenu>
      <NavigationMenuList className="gap-1">
        {navLinks.map((link) => {
          const isActive = pathname === link.href;

          return (
            <NavigationMenuItem key={link.title.EN}>
              {link.submenu && link.submenu.length > 0 ? (
                <>
                  <NavigationMenuTrigger className="bg-transparent hover:bg-muted/60 text-sm font-medium rounded-full px-3.5 py-2">
                    {getTitle(link.title)}
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[400px] gap-2 p-3 md:w-[500px] md:grid-cols-2 rounded-2xl">
                      {link.submenu.map((component) => (
                        <ListItem
                          key={component.title.EN}
                          title={getTitle(component.title)}
                          href={component.href}
                        />
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </>
              ) : (
                <NavigationMenuLink asChild active={isActive}>
                  <Link
                    href={link.href}
                    className={cn(
                      navigationMenuTriggerStyle(),
                      "bg-transparent text-sm font-medium rounded-full px-3.5 py-2 transition-all",
                      isActive
                        ? "bg-primary/10 text-primary font-semibold"
                        : "text-foreground/80 hover:text-foreground hover:bg-muted/60"
                    )}
                  >
                    {getTitle(link.title)}
                  </Link>
                </NavigationMenuLink>
              )}
            </NavigationMenuItem>
          );
        })}
      </NavigationMenuList>
    </NavigationMenu>
  );
};

const MobileNav = ({
  navLinks,
  setOpen,
  onOpenOfferDialog,
  calculatorEnabled,
}: {
  navLinks: NavLinkType[];
  setOpen: (open: boolean) => void;
  onOpenOfferDialog: () => void;
  calculatorEnabled: boolean;
}) => {
  const { language, t: dt } = useLanguage();
  const pathname = usePathname();

  const getTitle = (titleObj: { EN?: string; BG: string; NL?: string }) => {
    if (language === 'BG') return titleObj.BG;
    if (language === 'NL') return titleObj.NL || dt(titleObj.BG);
    return titleObj.EN || dt(titleObj.BG);
  };

  const handleLinkClick = () => {
    setOpen(false);
  };

  const renderNavLinks = (links: NavLinkType[], isSubmenu = false) => {
    return links.map((link) => {
      const Icon = link.icon;
      const isActive = pathname === link.href;

      if (link.submenu && link.submenu.length > 0) {
        return (
          <AccordionItem key={link.title.EN} value={link.title.EN} className="border-b-0">
            <AccordionTrigger className="py-3 px-4 text-base justify-start gap-3 font-semibold hover:no-underline hover:bg-muted/60 rounded-xl">
              {Icon && <Icon className="h-5 w-5 text-primary" />}
              <span>{getTitle(link.title)}</span>
            </AccordionTrigger>
            <AccordionContent className="pb-1 pl-6">
              <div className="flex flex-col gap-1 py-1">
                {renderNavLinks(link.submenu, true)}
              </div>
            </AccordionContent>
          </AccordionItem>
        );
      }

      return (
        <div key={link.title.EN}>
          <Link
            href={link.href}
            onClick={handleLinkClick}
            className={cn(
              "flex items-center gap-3 py-2.5 px-4 text-sm font-semibold rounded-xl transition-colors hover:bg-muted/60",
              isActive ? "bg-primary/10 text-primary" : "text-foreground",
              isSubmenu && "text-xs py-2 text-muted-foreground hover:text-foreground"
            )}
          >
            {Icon && !isSubmenu && <Icon className="h-4 w-4 text-primary" />}
            <span>{getTitle(link.title)}</span>
          </Link>
        </div>
      );
    });
  };

  return (
    <div className="flex-grow flex flex-col justify-between overflow-hidden">
      <div className="py-4 px-3 overflow-y-auto space-y-1">
        <Accordion type="multiple" className="w-full flex flex-col gap-1">
          {renderNavLinks(navLinks)}
        </Accordion>
      </div>

      <div className="p-4 border-t border-border/70 bg-muted/30 space-y-2.5">
        <div className={cn("grid gap-2", calculatorEnabled ? "grid-cols-2" : "grid-cols-1")}>
          <Button
            variant="outline"
            size="lg"
            className="h-11 rounded-xl flex items-center justify-center gap-2 text-xs font-bold"
            onClick={() => {
              onOpenOfferDialog();
              handleLinkClick();
            }}
          >
            <Mail className="h-4 w-4 text-primary" />
            <span>{dt("Поискай оферта")}</span>
          </Button>

          {calculatorEnabled && (
            <Button
              variant="default"
              size="lg"
              className="h-11 rounded-xl flex items-center justify-center gap-2 text-xs font-bold"
              asChild
            >
              <Link href="/calculator" onClick={handleLinkClick}>
                <Calculator className="h-4 w-4" />
                <span>{dt("Калкулатор")}</span>
              </Link>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Header;