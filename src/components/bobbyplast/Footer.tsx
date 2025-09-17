import Link from "next/link";
import { Facebook, Instagram, Linkedin } from "lucide-react";
import Logo from "./Logo";
import { Button } from "@/components/ui/button";

const quickLinks = [
  { title: "About Us", href: "#" },
  { title: "Products", href: "#" },
  { title: "Sustainability", href: "#" },
  { title: "Blog", href: "#" },
  { title: "Contact", href: "#" },
];

const productLinks = [
  { title: "Food Packaging", href: "#" },
  { title: "Industrial", href: "#" },
  { title: "Automotive", href: "#" },
  { title: "Medical", href: "#" },
];

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* About */}
          <div className="space-y-4">
            <Logo className="text-white"/>
            <p className="text-sm text-primary-foreground/70">
              Leading the plastic industry with innovation, quality, and a commitment to a sustainable future.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <Button asChild variant="ghost" size="icon" className="bg-white/10 hover:bg-white/20 text-white">
                <Link href="#" aria-label="Facebook"><Facebook size={20} /></Link>
              </Button>
               <Button asChild variant="ghost" size="icon" className="bg-white/10 hover:bg-white/20 text-white">
                <Link href="#" aria-label="Instagram"><Instagram size={20} /></Link>
              </Button>
               <Button asChild variant="ghost" size="icon" className="bg-white/10 hover:bg-white/20 text-white">
                <Link href="#" aria-label="LinkedIn"><Linkedin size={20} /></Link>
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.title}>
                  <Link href={link.href} className="text-sm text-primary-foreground/70 hover:text-white transition-colors">
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Products</h3>
            <ul className="space-y-2">
              {productLinks.map((link) => (
                <li key={link.title}>
                  <Link href={link.href} className="text-sm text-primary-foreground/70 hover:text-white transition-colors">
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Contact */}
          <div>
             <h3 className="text-lg font-semibold mb-4">Contact</h3>
             <div className="space-y-2 text-sm text-primary-foreground/70">
                <p>123 Plastic Ave, Industry City, 34000</p>
                <p>+90 123 456 78 90</p>
                <p>info@bobbyplast.com</p>
             </div>
          </div>

        </div>
      </div>
      <div className="bg-black/20 py-4">
        <div className="container mx-auto px-4 text-center text-xs text-primary-foreground/50">
          <p>&copy; {new Date().getFullYear()} BobbyPlast. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
