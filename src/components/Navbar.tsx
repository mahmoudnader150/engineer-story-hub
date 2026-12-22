import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Link, useLocation } from "react-router-dom";
import Icon from "@/components/Icon";
import QuickNav from "@/components/QuickNav";
import { useSectionNav } from "@/hooks/use-section-nav";
import { cn } from "@/lib/utils";

const links = [
  { id: "info", label: "Info" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Work" },
  { id: "contact", label: "Contact" },
];

const controlClass =
  "panel flex h-10 items-center justify-center gap-1 px-3 font-mono text-xs tracking-[0.4px] transition-colors hover:border-primary";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const { resolvedTheme, setTheme } = useTheme();
  const { pathname } = useLocation();
  const goTo = useSectionNav();
  const nextTheme = resolvedTheme === "light" ? "dark" : "light";

  // Highlights the section crossing a line 40% down the viewport.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -60% 0px" }
    );
    document.querySelectorAll("#top, #info, #skills, #work, #contact").forEach((section) => observer.observe(section));
    return () => {
      observer.disconnect();
      setActiveSection(null);
    };
  }, [pathname]);

  const handleNavigation = (id: string) => {
    setMenuOpen(false);
    goTo(id);
  };

  const handleLogoClick = () => {
    setMenuOpen(false);
    window.scrollTo({ top: 0 });
  };

  const navLink = (link: (typeof links)[number], className?: string) => (
    <button
      type="button"
      onClick={() => handleNavigation(link.id)}
      aria-current={activeSection === link.id ? "true" : undefined}
      className={cn(
        "text-sm font-semibold leading-5 tracking-[0.1px] transition-colors hover:text-foreground",
        activeSection === link.id ? "text-primary" : "text-muted-foreground",
        className
      )}
    >
      {link.label}
    </button>
  );

  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur-md">
      <div className="container-custom flex h-16 items-center justify-between gap-4">
        <Link to="/" onClick={handleLogoClick} className="flex items-center gap-2">
          <span className="flex size-8 items-center justify-center rounded-sm bg-primary font-mono text-xs font-bold tracking-[0.4px] text-primary-foreground">
            MN
          </span>
          <span className="hidden whitespace-nowrap font-display font-semibold tracking-[-0.4px] min-[400px]:inline">
            Mahmoud Nader
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden md:block">
          <ul className="flex items-center gap-6 lg:gap-8">
            {links.map((link) => (
              <li key={link.id} className="flex">
                {navLink(link)}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Open quick navigation"
            className={controlClass}
          >
            <Icon name="search" size={16} />
            <span className="hidden text-muted-foreground lg:inline">⌘K</span>
          </button>
          <button
            type="button"
            onClick={() => setTheme(nextTheme)}
            aria-label={`Switch to ${nextTheme} mode`}
            className={controlClass}
          >
            <Icon name={nextTheme === "light" ? "light_mode" : "dark_mode"} />
            <span className="hidden capitalize lg:inline">{nextTheme}</span>
          </button>
          <button
            type="button"
            onClick={() => handleNavigation("contact")}
            className="btn hidden h-10 whitespace-nowrap bg-primary px-6 text-primary-foreground hover:bg-primary/85 sm:inline-flex"
          >
            Book a Call
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className={cn(controlClass, "md:hidden")}
          >
            <Icon name={menuOpen ? "close" : "menu"} />
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav aria-label="Mobile navigation" className="border-t md:hidden">
          <ul className="container-custom flex flex-col py-2">
            {links.map((link) => (
              <li key={link.id}>{navLink(link, "w-full py-3 text-left")}</li>
            ))}
          </ul>
        </nav>
      )}

      <QuickNav open={searchOpen} onOpenChange={setSearchOpen} />
    </header>
  );
};

export default Navbar;
