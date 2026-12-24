export type NavLink = {
  label: string;
  href: string;
};

export const NAV_LINKS: readonly NavLink[] = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "About", href: "#about" },
];

export const AUTH_ROUTES = {
  login: "/login",
  register: "/register",
} as const;

export const DASHBOARD_ROUTE = "/dashboard";

/** Path prefixes that require a session (enforced in src/proxy.ts). */
export const PRIVATE_PATH_PREFIXES: readonly string[] = [DASHBOARD_ROUTE];

/** Pages only for logged-out users; logged-in users are sent to the dashboard. */
export const GUEST_ONLY_PATHS: readonly string[] = Object.values(AUTH_ROUTES);

export const GITHUB_URL = "https://github.com/Notely-Group-Project-2026";
