"use client";

import * as React from "react";
import Link from "next/link";
import {
  Menu,
  Search,
  X,
} from "lucide-react";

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
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useLanguage } from "@/context/language-context";
import { Separator } from "../ui/separator";

const Header = () => {
  const [openMobileMenu, setOpenMobileMenu] = React.useState(false);
  const { language, setLanguage } = useLanguage();

  const toggleLanguage = () => {
    setLanguage(language === 'EN' ? 'BG' : 'EN');
  }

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
                <Button variant="ghost" size="icon">
                    <Search />
                </Button>
                <Button variant="ghost" onClick={toggleLanguage}>{language === 'EN' ? 'BG' : 'EN'}</Button>
            </div>
          </div>

          {/* Mobile Menu */}
          <div className="lg:hidden flex items-center pr-4">
             <Button variant="ghost" size="icon">
                <Search />
            </Button>
             <Button variant="ghost" onClick={toggleLanguage}>{language === 'EN' ? 'BG' : 'EN'}</Button>
             <Sheet open={openMobileMenu} onOpenChange={setOpenMobileMenu}>
                <SheetTrigger asChild>
                    <Button variant="ghost" size="icon">
                        <Menu />
                        <span className="sr-only">Open menu</span>
                    </Button>
                </SheetTrigger>
                <SheetContent side="right" className="p-0 w-full max-w-sm">
                    <div className="p-4 flex justify-between items-center border-b">
                        <Logo />
                        <Button variant="ghost" size="icon" onClick={() => setOpenMobileMenu(false)}>
                            <X />
                            <span className="sr-only">Close menu</span>
                        </Button>
                    </div>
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
        {navLinks.map((link, index) => {
           if (link.separator) {
            return <Separator key={index} orientation="vertical" className="h-6 mx-2" />
           }
          
          return link.submenu ? (
            <NavigationMenuItem key={link.title[language]}>
              <NavigationMenuTrigger className="text-sm font-semibold uppercase tracking-wider">
                {link.title[language]}
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px] ">
                  {link.submenu.map((sublink) => (
                    <ListItem key={sublink.title[language]} title={sublink.title[language]} href={sublink.href}>
                      {sublink.submenu ? (
                        <div className="mt-2 space-y-2">
                          {sublink.submenu.map(item => (
                               <Link key={item.title[language]} href={item.href} className="block text-sm text-muted-foreground hover:text-foreground">{item.title[language]}</Link>
                          ))}
                        </div>
                      ) : null}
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
        })}
      </NavigationMenuList>
    </NavigationMenu>
  )
};

const MobileNav = ({ setOpen }: { setOpen: (open: boolean) => void }) => {
  const { language } = useLanguage();
  const handleLinkClick = () => setOpen(false);

  const renderNavLinks = (links: NavLinkType[], isSubmenu = false) => {
    return links.map((link, index) => {
      if (link.separator) {
        return <Separator key={index} className="my-2" />;
      }
      if (link.submenu) {
        return (
          <AccordionItem key={link.title[language]} value={link.title[language]} className="border-b-0">
            <AccordionTrigger className="py-3 px-4 text-left justify-between hover:no-underline hover:bg-muted">
              {link.title[language]}
            </AccordionTrigger>
            <AccordionContent className="pb-0 pl-4 bg-secondary/50">
              <Accordion type="multiple" className="w-full">
                {renderNavLinks(link.submenu, true)}
              </Accordion>
            </AccordionContent>
          </AccordionItem>
        );
      }
      return (
        <div key={link.title[language]} className={cn("border-b", isSubmenu && "border-t")}>
            <Link href={link.href} onClick={handleLinkClick} className="block py-3 px-4 hover:bg-muted">
            {link.title[language]}
            </Link>
        </div>
      );
    });
  };

  return (
    <Accordion type="multiple" className="w-full text-lg font-semibold uppercase tracking-wider">
        {renderNavLinks(navLinks)}
    </Accordion>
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

export default Header;
