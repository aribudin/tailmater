import { Link } from "@tanstack/react-router";

import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

export function Header({ title }: { title: string }) {
  return (
    <header className="fixed inset-x-0 top-0 z-40 flex h-16 items-center justify-between bg-surface-container px-4 md:relative md:justify-center md:bg-transparent">
      <Link to="/" aria-label="Tailmater home" className="md:hidden">
        <Logo />
      </Link>
      <h1 className="text-[1.375rem] leading-7">{title}</h1>
      <div className="md:hidden">
        <ThemeToggle side="bottom" />
      </div>
    </header>
  );
}
