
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
  ChevronDown,
  Calculator,
  User,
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
import { translations } from "@/lib/data/translations";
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
import { Skeleton } from "../ui/skeleton";
import LanguageSwitcher from "./LanguageSwitcher";
import { motion, AnimatePresence } from "framer-motion";

const Header = () => {
  const [openMobileMenu, setOpenMobileMenu] = React.useState(false);
  const [isOfferDialogOpen, setIsOfferDialogOpen] = React.useState(false);
  const [navLinks, setNavLinks] = React.useState<NavLinkType[]>([]);
  const [settings, setSettings] = React.useState<SiteSettings | null>(null);
  const { language } = useLanguage();
  const t = translations[language].mobileNav;
  const [scrolled, setScrolled] = React.useState(false);
  const pathname = usePathname();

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
            const products = productSnapshot.docs.map(doc => ({id: doc.id, ...doc.data()})) as Product[];
            const productSubmenu: NavLinkType[] = products.map(product => ({
                title: { EN: product.title_en, BG: product.title_bg },
                href: `/products/${product.id}`
            }));

            const serviceSnapshot = await getDocs(collection(firestore, "services"));
            const services = serviceSnapshot.docs.map(doc => ({id: doc.id, ...doc.data()})) as Service[];
            const serviceSubmenu: NavLinkType[] = services.map(service => ({
                title: { EN: service.title_en, BG: service.title_bg },
                href: `/services/${service.id}`
            }));

            const staticLinks: NavLinkType[] = [
              { title: { EN: 'Home', BG: 'Начало' }, href: '/', icon: Home },
              { title: { EN: 'About', BG: 'За нас' }, href: '/about', icon: User },
              {
                title: { EN: 'Products', BG: 'Продукти' },
                href: '#',
                icon: LayoutGrid,
                submenu: productSubmenu
              },
              {
                title: { EN: 'Services', BG: 'Услуги' },
                href: '#',
                icon: Wrench,
                submenu: serviceSubmenu,
              },
              { title: { EN: 'Projects', BG: 'Проекти' }, href: '/projects', icon: Building },
              { title: { EN: 'Blog', BG: 'Блог' }, href: '/blog', icon: Rss },
              { title: { EN: 'Contact', BG: 'Контакти' }, href: '/#contact', icon: Mail }
            ];
            setNavLinks(staticLinks);
        } catch (error) {
            console.error("Error fetching nav links:", error);
        }
    }
    const fetchSettings = async () => {
        const settingsRef = doc(firestore, 'site_settings', 'config');
        const docSnap = await getDoc(settingsRef);
        if (docSnap.exists()) {
            setSettings(docSnap.data() as SiteSettings);
        }
    }
    fetchNavLinks();
    fetchSettings();
  }, [])
  
  const isHomePage = pathname === '/';
  const showTextLogo = !scrolled && isHomePage;

  return (
    <>
      <header className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          (scrolled || !isHomePage) ? "bg-background shadow-md" : "bg-transparent",
      )}>
         <div className="container mx-auto px-4">
            <div className="flex h-20 items-center justify-between">
                <div className="flex-1 flex justify-start">
                    <Link href="/" className="relative h-12 w-40 flex items-center">
                        <AnimatePresence>
                            {showTextLogo && (
                                <motion.span 
                                    className="absolute inset-0 flex items-center font-bold text-2xl text-white"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    BobbyPlast
                                </motion.span>
                            )}
                        </AnimatePresence>
                        <AnimatePresence>
                            {!showTextLogo && (
                                <motion.div
                                    className="absolute inset-0"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <Logo />
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </Link>
                </div>
                <div className="hidden items-center gap-1 md:flex flex-1 justify-center">
                    <DesktopNav navLinks={navLinks} scrolled={scrolled || !isHomePage} />
                </div>
                <div className="hidden items-center gap-2 pl-4 md:flex flex-1 justify-end">
                    <LanguageSwitcher variant={ (scrolled || !isHomePage) ? 'ghost' : 'outline'} className={cn((scrolled || !isHomePage) ? 'text-foreground' : 'text-white border-white/50 hover:bg-white/10 hover:text-white')}/>
                    <Button size="sm" onClick={() => setIsOfferDialogOpen(true)}>
                        <span className="hidden lg:inline">{language === "BG" ? "Контакти" : "Contact"}</span>
                        <Mail className="lg:hidden h-4 w-4"/>
                    </Button>
                </div>
                <div className="flex items-center gap-1 md:hidden">
                    <Sheet open={openMobileMenu} onOpenChange={setOpenMobileMenu}>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon" className={cn('hover:bg-white/10', (scrolled || !isHomePage) ? 'text-primary' : 'text-white')}>
                                <Menu />
                                <span className="sr-only">Open menu</span>
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right" className="p-0 w-full max-w-sm flex flex-col" showCloseButton={false}>
                            <SheetHeader className="p-4 border-b flex flex-row items-center justify-between">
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
      </header>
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
            "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
            className
          )}
          {...props}
        >
          <div className="text-sm font-medium leading-none">{title}</div>
          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
            {children}
          </p>
        </a>
      </NavigationMenuLink>
    </li>
  );
});
ListItem.displayName = "ListItem";

const DesktopNav = ({ navLinks, scrolled }: { navLinks: NavLinkType[], scrolled: boolean }) => {
    const { language } = useLanguage();
    const pathname = usePathname();
    const mounted = React.useRef(false);

    React.useEffect(() => {
        mounted.current = true;
    }, []);

    if (!mounted.current) {
        return <div style={{width: "450px"}}><Skeleton className="h-10 w-full bg-white/20" /></div>;
    }

    return (
        <NavigationMenu>
            <NavigationMenuList>
                {navLinks.map(link => (
                     <NavigationMenuItem key={link.title.EN}>
                         {link.submenu ? (
                            <>
                                <NavigationMenuTrigger className={cn("bg-transparent", scrolled ? "text-foreground" : "text-white hover:bg-white/10 focus:bg-white/10 data-[state=open]:bg-white/10")}>{link.title[language]}</NavigationMenuTrigger>
                                <NavigationMenuContent>
                                    <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px] ">
                                    {link.submenu.map((component) => (
                                        <ListItem
                                            key={component.title.EN}
                                            title={component.title[language]}
                                            href={component.href}
                                        />
                                    ))}
                                    </ul>
                                </NavigationMenuContent>
                            </>
                         ) : (
                            <NavigationMenuLink asChild active={pathname === link.href}>
                                <Link href={link.href} className={cn(navigationMenuTriggerStyle(), "bg-transparent", scrolled ? "text-foreground" : "text-white hover:bg-white/10 focus:bg-white/10", pathname === link.href && (scrolled ? "bg-accent/10 text-accent" : "bg-white/10 text-white"))}>
                                    {link.title[language]}
                                </Link>
                            </NavigationMenuLink>
                         )}
                     </NavigationMenuItem>
                ))}
            </NavigationMenuList>
        </NavigationMenu>
    );
}

const MobileNav = ({ navLinks, setOpen, onOpenOfferDialog, calculatorEnabled }: { navLinks: NavLinkType[], setOpen: (open: boolean) => void, onOpenOfferDialog: () => void, calculatorEnabled: boolean }) => {
    const { language } = useLanguage();
    const pathname = usePathname();
    const t = translations[language].mobileNav;

    const handleLinkClick = (href: string) => {
        setOpen(false);
    };

    const renderNavLinks = (links: NavLinkType[], isSubmenu = false) => {
      return links.map((link) => {
        const Icon = link.icon;
        const isActive = pathname === link.href;

        if (link.submenu && link.submenu.length > 0) {
          return (
            <AccordionItem key={link.title.EN} value={link.title.EN} className="border-b-0">
              <AccordionTrigger className="py-3 px-4 text-lg justify-start gap-4 font-semibold hover:no-underline hover:bg-muted [&>svg]:h-5 [&>svg]:w-5">
                {Icon && <Icon />}
                <span>{link.title[language]}</span>
              </AccordionTrigger>
              <AccordionContent className="pb-0 pl-8">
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
              onClick={() => handleLinkClick(link.href)}
              className={cn(
                "flex items-center gap-4 py-3 px-4 text-lg font-semibold hover:bg-muted",
                isActive && "text-primary",
                isSubmenu && "text-base py-2"
              )}
            >
              {Icon && !isSubmenu && <Icon className="h-5 w-5" />}
              <span>{link.title[language]}</span>
            </Link>
          </div>
        );
      });
    };

    return (
        <div className="flex-grow flex flex-col justify-between">
            <div className="py-4 overflow-y-auto">
                <Accordion type="multiple" className="w-full flex flex-col pt-2">
                  {renderNavLinks(navLinks)}
                </Accordion>
            </div>
             <div className="p-4 border-t bg-secondary">
                <div className={cn("grid gap-4", calculatorEnabled ? "grid-cols-2" : "grid-cols-1")}>
                     <Button variant="outline" size="lg" className="h-auto py-3 flex flex-col items-center justify-center text-center" onClick={() => { onOpenOfferDialog(); handleLinkClick(''); }}>
                        <Mail size={20} className="mb-1" />
                        <span className="text-xs font-semibold whitespace-normal">{t.requestOffer}</span>
                    </Button>
                    {calculatorEnabled && (
                        <Button variant="default" size="lg" className="h-auto py-3 w-full flex flex-col items-center justify-center text-center" asChild>
                            <Link href="/calculator" onClick={() => handleLinkClick('/calculator')}>
                                <Calculator size={20} className="mb-1" />
                                <span className="text-xs font-semibold whitespace-normal">{t.calculator}</span>
                            </Link>
                        </Button>
                    )}
                </div>
            </div>
      </div>
    );
  };

export default Header;
