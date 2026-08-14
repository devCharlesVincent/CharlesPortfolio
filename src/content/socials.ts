export type SocialLink = {
  label: string;
  href: string;
  icon: "github" | "linkedin" | "facebook" | "instagram" | "x" | "mail";
  isPlaceholder?: boolean;
};

export const socials: SocialLink[] = [
  {
    label: "Email",
    href: "mailto:areola.charlesvincent.ucu.cpe@gmail.com",
    icon: "mail",
  },
  {
    label: "GitHub",
    href: "https://github.com/devCharlesVincent",
    icon: "github",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/charles-vincent-areola-3a44393a5/",
    icon: "linkedin",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/CharlesYoLim",
    icon: "facebook",
  },
  // [PLACEHOLDER] No Instagram/X handle provided yet — omitted from display
  // rather than showing an unverified link. Add back to `socials` above once
  // you have real handles for either.
];

// GitHub username used for the live contribution graph + latest repos widget.
export const githubUsername = "devCharlesVincent";
