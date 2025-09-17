"use client";

import * as React from "react";
import Link from "next/link";
import {
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  Menu,
  Phone,
  ChevronDown,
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

const Header = () => {
  const [isSticky, setIsSticky] = React.useState(false);
  const [openMobileMenu, setOpenMobileMenu] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 80);
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header className={cn("w-full top-0 z-50 transition-all duration-300", isSticky ? 'sticky bg-background/95 shadow-md backdrop-blur-sm' : 'relative')}>
      {/* Top Bar */}
      <div className="bg-primary text-primary-foreground py-2 text-xs">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2">
              <Phone size={14} />
              <span>+90 123 456 78 90</span>
            </div>
            <div className="hidden md:flex items-center gap-2">
              <Mail size={14} />
              <span>info@bobbyplast.com</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Link href="#" aria-label="Facebook"><Facebook size={14} /></Link>
              <Link href="#" aria-label="Instagram"><Instagram size={14} /></Link>
              <Link href="#" aria-label="LinkedIn"><Linkedin size={14} /></Link>
            </div>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="sm" className="h-auto p-1 text-xs text-primary-foreground hover:bg-white/10">EN</Button>
              <span>/</span>
              <Button variant="ghost" size="sm" className="h-auto p-1 text-xs text-primary-foreground/70 hover:bg-white/10">TR</Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="border-b">
        <div className="container mx-auto px-4 flex justify-between items-center h-20">
          <Link href="/">
            <Logo />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:block">
            <DesktopNav />
          </div>

          {/* Mobile Menu */}
          <div className="lg:hidden">
             <Sheet open={openMobileMenu} onOpenChange={setOpenMobileMenu}>
                <SheetTrigger asChild>
                    <Button variant="ghost" size="icon">
                        <Menu />
                        <span className="sr-only">Open menu</span>
                    </Button>
                </SheetTrigger>
                <SheetContent side="left" className="p-0 w-full max-w-sm">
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

const DesktopNav = () => (
  <NavigationMenu>
    <NavigationMenuList>
      {navLinks.map((link) =>
        link.submenu ? (
          <NavigationMenuItem key={link.title}>
            <NavigationMenuTrigger className="text-sm font-semibold uppercase tracking-wider">
              {link.title}
            </NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px] ">
                {link.submenu.map((sublink) => (
                  <ListItem key={sublink.title} title={sublink.title} href={sublink.href}>
                    {sublink.submenu ? (
                      <div className="mt-2 space-y-2">
                        {sublink.submenu.map(item => (
                             <Link key={item.title} href={item.href} className="block text-sm text-muted-foreground hover:text-foreground">{item.title}</Link>
                        ))}
                      </div>
                    ) : null}
                  </ListItem>
                ))}
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
        ) : (
          <NavigationMenuItem key={link.title}>
            <Link href={link.href} legacyBehavior passHref>
              <NavigationMenuLink className={cn(navigationMenuTriggerStyle(), "text-sm font-semibold uppercase tracking-wider")}>
                {link.title}
              </NavigationMenuLink>
            </Link>
          </NavigationMenuItem>
        )
      )}
    </NavigationMenuList>
  </NavigationMenu>
);

const MobileNav = ({ setOpen }: { setOpen: (open: boolean) => void }) => {
  const handleLinkClick = () => setOpen(false);

  const renderNavLinks = (links: NavLinkType[], isSubmenu = false) => {
    return links.map((link) => {
      if (link.submenu) {
        return (
          <AccordionItem key={link.title} value={link.title} className="border-b-0">
            <AccordionTrigger className="py-3 px-4 text-left justify-between hover:no-underline hover:bg-muted">
              {link.title}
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
        <div key={link.title} className={cn("border-b", isSubmenu && "border-t")}>
            <Link href={link.href} onClick={handleLinkClick} className="block py-3 px-4 hover:bg-muted">
            {link.title}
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
          <div className="line-clamp-2 text-sm leading-snug text-muted-foreground">
            {children}
          </div>
        </a>
      </NavigationMenuLink>
    </li>
  );
});
ListItem.displayName = "ListItem";

export default Header;
