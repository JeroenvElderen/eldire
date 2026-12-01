export const site = {
  name: "Eldire Photography",
  location: "Wicklow, Ireland",
  description: "Timeless photography inspired by genuine emotion, connection and individuality. Dog and animal photography in Wicklow, Ireland.",
  // Dark-background colour variants; original master SVGs remain in public/images.
  logo: "/images/eldire-logo-dark.svg" as string | null,
  compactLogo: "/images/eldire-mark-dark.svg" as string | null,
  // Add real contact details before accepting enquiries.
  email: null as string | null,
  instagram: null as string | null,
  facebook: null as string | null,
} as const;

export const navigation = [
  { label: "Home", href: "#home", icon: "home" },
  { label: "Photography", href: "#photography", icon: "camera" },
  { label: "Portfolio", href: "#portfolio", icon: "images" },
  { label: "About", href: "#about", icon: "user" },
  { label: "Contact", href: "#contact", icon: "mail" },
] as const;
