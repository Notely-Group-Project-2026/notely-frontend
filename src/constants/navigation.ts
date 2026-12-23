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

export const GITHUB_URL = "https://github.com/Notely-Group-Project-2026";
