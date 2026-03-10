import logo from "@/assets/logo.jpg";
import { Instagram, Youtube } from "lucide-react";

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.75a8.18 8.18 0 0 0 4.78 1.54V6.84a4.84 4.84 0 0 1-1.02-.15Z"/>
  </svg>
);

const socialLinks = [
  { icon: Instagram, href: "https://instagram.com/gamemedo", label: "Instagram" },
  { icon: TikTokIcon, href: "https://tiktok.com/@gamemedo", label: "TikTok" },
  { icon: Youtube, href: "https://youtube.com/@gamemedo", label: "YouTube" },
];

const Footer = () => {
  return (
    <footer className="bg-background border-t border-border py-10 px-4">
      <div className="container mx-auto max-w-6xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <img src={logo} alt="GameMedo" className="h-8 w-8 rounded-full" />
          <span className="font-heading text-lg font-bold tracking-wider text-foreground">
            GAME<span className="text-primary">MEDO</span>
          </span>
        </div>

        <div className="flex gap-6">
          {["Services", "Pricing", "Book A Call"].map((link) => (
            <a
              key={link}
              href={`#${link === "Book A Call" ? "booking" : link.toLowerCase()}`}
              className="text-muted-foreground text-sm hover:text-primary transition-colors"
            >
              {link}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          {socialLinks.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Icon className="w-5 h-5" />
            </a>
          ))}
        </div>

        <p className="text-muted-foreground text-xs">
          © {new Date().getFullYear()} GameMedo. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
