import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { AUTH_ROUTES, GITHUB_URL, NAV_LINKS } from "@/constants/navigation";
import GithubIcon from "@/components/icons/GithubIcon";
import ThemeSwitcher from "@/components/notely/ThemeSwitcher";

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-transparent">
      <div className="mx-auto grid h-16 w-full max-w-6xl grid-cols-[1fr_auto] items-center px-5 md:grid-cols-[1fr_1fr_1fr] md:px-8">
        <Link
          href="/"
          className="justify-self-start text-lg font-semibold tracking-tight"
        >
          Notely
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center justify-center gap-8">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center justify-end gap-2">
          <Link
            href={AUTH_ROUTES.login}
            className={buttonVariants({ variant: "ghost" })}
          >
            Login
          </Link>
          <Link
            href={AUTH_ROUTES.register}
            className={buttonVariants({ variant: "default" })}
          >
            Register
          </Link>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub repository"
            className={`${buttonVariants({ variant: "ghost", size: "icon" })} justify-self-end`}
          >
            <GithubIcon />
          </a>
          <ThemeSwitcher />
        </div>
      </div>
    </header>
  );
}
