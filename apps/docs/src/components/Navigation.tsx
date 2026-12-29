import {
  buttonVariants,
  cn,
  Icon,
  NavigationBar,
  NavigationItem,
  NavigationRail,
  NavigationRailFooter,
  NavigationRailHeader,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@tailmater/react";
import { Link } from "@tanstack/react-router";

import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

const pages = [
  { to: "/", label: "Components", icon: "widgets" },
  { to: "/colors", label: "Colors", icon: "format_paint" },
  { to: "/typography", label: "Typography", icon: "format_size" },
  { to: "/shape", label: "Shape", icon: "rounded_corner" },
  { to: "/elevation", label: "Elevation", icon: "invert_colors" },
] as const;

function PageLinks() {
  return pages.map(({ to, label, icon }) => (
    <NavigationItem key={to} render={<Link to={to} />} icon={<Icon>{icon}</Icon>}>
      {label}
    </NavigationItem>
  ));
}

/** Rail on medium and larger screens, bottom bar on small ones. */
export function Navigation() {
  return (
    <>
      <NavigationRail
        aria-label="Pages"
        className="fixed inset-y-0 left-0 z-40 hidden w-24 bg-surface-container md:flex"
      >
        <NavigationRailHeader>
          <Link to="/" aria-label="Tailmater home">
            <Logo />
          </Link>
        </NavigationRailHeader>
        <PageLinks />
        <NavigationRailFooter>
          <Tooltip>
            <TooltipTrigger
              render={
                <a
                  href="https://github.com/aribudin/tailmater"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Download from GitHub"
                  className={cn(
                    buttonVariants({ variant: "ghost", size: "icon-lg" }),
                    "text-muted-foreground",
                  )}
                />
              }
            >
              <Icon>download</Icon>
            </TooltipTrigger>
            <TooltipContent>Download from GitHub</TooltipContent>
          </Tooltip>
          <ThemeToggle />
        </NavigationRailFooter>
      </NavigationRail>
      {/* Items as wide as their labels need: five equal ones are too narrow for "Components". */}
      <NavigationBar
        aria-label="Pages"
        className="fixed inset-x-0 bottom-0 z-40 gap-0 *:data-[slot=navigation-item]:flex-auto md:hidden"
      >
        <PageLinks />
      </NavigationBar>
    </>
  );
}
