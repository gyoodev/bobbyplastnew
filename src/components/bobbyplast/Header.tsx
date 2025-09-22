
"use client";

import * as React from "react";
import Link from "next/link";
import {
  Menu,
  X,
  Sun,
  Moon,
  Laptop,
  Calculator,
  Send,
  Home,
  Rss,
  LayoutGrid,
  ShieldCheck,
  Wrench,
  Mail,
  Building
} from "lucide-react";
import { usePathname } from 'next/navigation';
import { useTheme } from "next-themes";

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
import { useMounted } from "@/hooks/use-mounted";
import { translations } from "@/lib/data/translations";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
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
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../ui/tooltip";
import { Skeleton } from "../ui/skeleton";


const LanguageSwitcher = () => {
    const { language, setLanguage } = useLanguage();
    const mounted = useMounted();
  
    const toggleLanguage = () => {
      setLanguage(language === 'EN' ? 'BG' : 'EN');
    }
  
    if (!mounted) {
      return <Button variant="secondary" size="sm" className="w-12 rounded-full"></Button>;
    }
  
    return (
      <Button variant="ghost" size="sm" onClick={toggleLanguage} className="font-semibold rounded-full w-12">{language === 'EN' ? 'BG' : 'EN'}</Button>
    );
}

const Header = () => {
  const [openMobileMenu, setOpenMobileMenu] = React.useState(false);
  const [isOfferDialogOpen, setIsOfferDialogOpen] = React.useState(false);
  const [navLinks, setNavLinks] = React.useState<NavLinkType[]>([]);
  const [settings, setSettings] = React.useState<SiteSettings | null>(null);
  const { language } = useLanguage();
  const t = translations[language].mobileNav;

  const [isHidden, setIsHidden] = React.useState(false);
  const lastScrollY = React.useRef(0);

  const handleScroll = React.useCallback(() => {
    const currentScrollY = window.scrollY;
    if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
      // Scrolling down
      setIsHidden(true);
    } else {
      // Scrolling up
      setIsHidden(false);
    }
    lastScrollY.current = currentScrollY;
  }, []);

  React.useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [handleScroll]);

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
              { title: { EN: 'Why Us', BG: 'Защо нас' }, href: '/#why-us', icon: ShieldCheck },
              { title: { EN: 'Contact', BG: 'Контакти' }, href: '/#contact', icon: Mail },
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

  return (
    <>
      <header className={cn(
        "sticky top-0 z-50 w-full bg-secondary shadow-sm transition-transform duration-300",
        isHidden && "-translate-y-full"
      )}>
        <div className="container mx-auto px-4">
          <div className="flex h-20 items-center justify-between">
            <Link href="/">
                <Logo />
            </Link>
            <div className="hidden items-center gap-1 md:flex">
              <DesktopNav navLinks={navLinks} />
                <div className={cn("grid gap-2 pl-4", settings?.calculatorEnabled ? "grid-cols-2" : "grid-cols-1 justify-center")}>
                    <Button variant="outline" size="sm" onClick={() => setIsOfferDialogOpen(true)}>
                        <Send className="mr-2 h-4 w-4" />
                        {t.requestOffer}
                    </Button>
                    {settings?.calculatorEnabled && (
                        <Button size="sm" asChild>
                            <Link href="/calculator">
                                <Calculator className="mr-2 h-4 w-4" />
                            {t.calculator}
                            </Link>
                        </Button>
                    )}
                </div>
               <LanguageSwitcher />
            </div>
            <div className="flex items-center gap-1 md:hidden">
              <Sheet open={openMobileMenu} onOpenChange={setOpenMobileMenu}>
                  <SheetTrigger asChild>
                      <Button variant="ghost" size="icon">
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

const DesktopNav = ({ navLinks }: { navLinks: NavLinkType[] }) => {
    const { language } = useLanguage();
    const mounted = useMounted();
  
    if (!mounted) {
        return <div style={{width: "450px"}}><Skeleton className="h-10 w-full" /></div>;
    }
  
    return (
        <NavigationMenu>
            <NavigationMenuList>
                {navLinks.map(link => (
                     <NavigationMenuItem key={link.title.EN}>
                         {link.submenu ? (
                            <>
                                <NavigationMenuTrigger>{link.title[language]}</NavigationMenuTrigger>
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
                            <NavigationMenuLink asChild>
                                <Link href={link.href} className={navigationMenuTriggerStyle()}>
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
      if (href.startsWith('#')) {
        setOpen(false);
      }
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
                     <Button variant="outline" size="lg" className="h-auto py-3 flex flex-col items-center justify-center text-center" onClick={onOpenOfferDialog}>
                        <Send size={20} className="mb-1" />
                        <span className="text-xs font-semibold whitespace-normal">{t.requestOffer}</span>
                    </Button>
                    {calculatorEnabled && (
                        <Button variant="default" size="lg" className="h-auto py-3 w-full flex flex-col items-center justify-center text-center" asChild>
                            <Link href="/calculator">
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
