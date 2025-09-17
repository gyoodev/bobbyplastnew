
"use client";

import * as React from "react";
import Link from "next/link";
import {
  Menu,
  X,
  ChevronDown
} from "lucide-react";
import { usePathname } from 'next/navigation';

import { navLinks } from "@/lib/data/nav-links";
import type { NavLink as NavLinkType } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import Logo from "@/components/bobbyplast/Logo";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useLanguage } from "@/context/language-context";
import { useMounted } from "@/hooks/use-mounted";

const LanguageSwitcher = () => {
    const { language, setLanguage } = useLanguage();
    const mounted = useMounted();
  
    const toggleLanguage = () => {
      setLanguage(language === 'EN' ? 'BG' : 'EN');
    }
  
    if (!mounted) {
      // Return a placeholder or null to avoid hydration mismatch
      return <Button variant="ghost" style={{ width: '48px' }}></Button>;
    }
  
    return (
      <Button variant="ghost" onClick={toggleLanguage}>{language === 'EN' ? 'BG' : 'EN'}</Button>
    );
  }

const Header = () => {
  const [openMobileMenu, setOpenMobileMenu] = React.useState(false);

  return (
    <header className="sticky w-full top-0 z-50 transition-all duration-300 bg-card shadow-md">
      <nav className="border-b">
        <div className="container mx-auto px-0 flex justify-between items-stretch h-20">
          <div className="bg-primary flex items-center px-8">
            <Link href="/">
              <Logo className="text-white" />
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex flex-1 justify-end items-center pr-4">
             <div className="flex-1">
                <DesktopNav />
             </div>
            <div className="flex items-center gap-2">
                <LanguageSwitcher />
            </div>
          </div>

          {/* Mobile Menu */}
          <div className="lg:hidden flex items-center pr-4">
             <LanguageSwitcher />
             <Sheet open={openMobileMenu} onOpenChange={setOpenMobileMenu}>
                <SheetTrigger asChild>
                    <Button variant="ghost" size="icon">
                        <Menu />
                        <span className="sr-only">Open menu</span>
                    </Button>
                </SheetTrigger>
                <SheetContent side="right" className="p-0 w-full max-w-sm">
                  <SheetHeader className="p-4 border-b flex flex-row items-center justify-between">
                    <SheetTitle>
                      <Logo className="text-foreground" />
                    </SheetTitle>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setOpenMobileMenu(false)}
                    >
                      <X />
                      <span className="sr-only">Close menu</span>
                    </Button>
                  </SheetHeader>
                    <MobileNav setOpen={setOpenMobileMenu} />
                </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>
    </header>
  );
};

const DesktopNav = () => {
  const { language } = useLanguage();

  return (
    <NavigationMenu>
      <NavigationMenuList>
        {navLinks.map((link) => (
          link.submenu ? (
            <NavigationMenuItem key={link.title[language]}>
              <NavigationMenuTrigger className="text-sm font-semibold uppercase tracking-wider">
                {link.title[language]}
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px] ">
                  {link.submenu.map((sublink) => (
                     <ListItem
                        key={sublink.title[language]}
                        href={sublink.href}
                        title={sublink.title[language]}
                      >
                         {sublink.submenu && (
                           <div className="mt-2 space-y-2">
                             {sublink.submenu.map(item => (
                                   <Link key={item.title[language]} href={item.href} className="block text-sm text-muted-foreground hover:text-foreground">{item.title[language]}</Link>
                              ))}
                            </div>
                         )}
                      </ListItem>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
          ) : (
            <NavigationMenuItem key={link.title[language]}>
              <Link href={link.href} legacyBehavior passHref>
                <NavigationMenuLink className={cn(navigationMenuTriggerStyle(), "text-sm font-semibold uppercase tracking-wider")}>
                  {link.title[language]}
                </NavigationMenuLink>
              </Link>
            </NavigationMenuItem>
          )
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  )
};

const MobileNav = ({ setOpen }: { setOpen: (open: boolean) => void }) => {
    const { language } = useLanguage();
    const pathname = usePathname();
    const handleLinkClick = () => setOpen(false);
  
    const renderNavLinks = (links: NavLinkType[]) => {
      return links.map((link) => {
        const Icon = link.icon;
        const isActive = pathname === link.href;
  
        if (link.submenu) {
          return (
            <AccordionItem key={link.title[language]} value={link.title[language]} className="border-b-0">
              <AccordionTrigger className="py-3 px-4 text-lg justify-start gap-4 font-semibold hover:no-underline hover:bg-muted [&>svg]:h-5 [&>svg]:w-5">
                {Icon && <Icon />}
                <span>{link.title[language]}</span>
              </AccordionTrigger>
              <AccordionContent className="pb-0 pl-12">
                <div className="flex flex-col gap-2 py-2">
                  {link.submenu.map(sublink => (
                      <Link
                          key={sublink.title[language]}
                          href={sublink.href}
                          onClick={handleLinkClick}
                          className="block py-2 text-base hover:text-primary"
                      >
                          {sublink.title[language]}
                      </Link>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          );
        }
        return (
          <div key={link.title[language]}>
            <Link
              href={link.href}
              onClick={handleLinkClick}
              className={cn(
                "flex items-center gap-4 py-3 px-4 text-lg font-semibold hover:bg-muted",
                isActive && "bg-blue-100 text-primary"
              )}
            >
              {Icon && <Icon className="h-5 w-5" />}
              <span>{link.title[language]}</span>
            </Link>
          </div>
        );
      });
    };
  
    return (
      <div className="p-4">
        <Accordion type="multiple" className="w-full flex flex-col gap-2">
          {renderNavLinks(navLinks)}
        </Accordion>
      </div>
    );
  };

const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a">
>(({ className, title, children, href, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <Link
          href={href!}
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
        </Link>
      </NavigationMenuLink>
    </li>
  );
});
ListItem.displayName = "ListItem";

export default Header;
