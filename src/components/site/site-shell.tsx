import Link from "next/link";
import { cn } from "cn";
import { MailIcon } from "lucide-react";

import { Chat } from "@/components/chat/chat";
import { buttonVariants } from "@/components/ui/button";
import { site } from "@/content/site";

import { GitHubIcon, LinkedInIcon } from "./brand-icons";
import { ExternalLink } from "./external-link";
import { GadgetIcon } from "./gadget-icon";
import { ThemeSwitch } from "./theme-switch";

const contacts = [
  { label: "Email", href: `mailto:${site.email}`, Icon: MailIcon },
  { label: "GitHub", href: site.github, Icon: GitHubIcon },
  { label: "LinkedIn", href: site.linkedin, Icon: LinkedInIcon },
];

// The space below the footer keeps the chat button off the contact icons.
export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto flex w-full max-w-[1160px] flex-1 flex-col gap-9 px-4 pt-4 pb-28 md:px-6 md:pt-6">
      <header className="flex items-center justify-between gap-6">
        <Link href="/" aria-label={`${site.name}, home`}>
          <GadgetIcon className="size-11" />
        </Link>
        <nav aria-label="Main" className="flex items-center gap-4 md:gap-6">
          <Link href="/#work" className="py-3 hover:underline">
            Work
          </Link>
          <Link href="/#projects" className="py-3 hover:underline">
            Projects
          </Link>
          <ThemeSwitch />
        </nav>
      </header>
      <main className="flex flex-1 flex-col gap-9">{children}</main>
      <footer className="flex flex-wrap items-center justify-between gap-x-10 gap-y-4 border-t pt-7">
        <span className="text-xl font-semibold">Say hello</span>
        <ul className="flex gap-3.5">
          {contacts.map(({ label, href, Icon }) => {
            // Email opens the visitor's mail app, so it needs no new tab.
            const Anchor = href.startsWith("mailto:") ? "a" : ExternalLink;
            return (
              <li key={label}>
                <Anchor
                  href={href}
                  title={label}
                  className={cn(
                    buttonVariants({ variant: "secondary" }),
                    "key size-12 border-0",
                  )}
                >
                  <Icon className="size-[22px]" aria-hidden="true" />
                  <span className="sr-only">{label}</span>
                </Anchor>
              </li>
            );
          })}
        </ul>
      </footer>
      <Chat />
    </div>
  );
}
