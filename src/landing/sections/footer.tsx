"use client";

import Link from "next/link";

import { IconBrandFacebook, IconBrandGithub, IconBrandInstagram, IconBrandYoutube } from "@tabler/icons-react";

const settings = {
  links: [
    { title: "Sobre", href: "/" },
    { title: "Blog", href: "/" },
    { title: "Carreiras", href: "/" },
    { title: "Imprensa", href: "/" },
    { title: "Parceiros", href: "/" },
    { title: "Contato", href: "/" },
  ],
  socialMedia: [
    { title: "Facebook", icon: IconBrandFacebook, href: "/" },
    { title: "Instagram", icon: IconBrandInstagram, href: "/" },
    { title: "Github", icon: IconBrandGithub, href: "/" },
    { title: "Youtube", icon: IconBrandYoutube, href: "/" },
  ],
  copyright: "© 2026 SaaS Manager. Todos os direitos reservados.",
};

export default function Footer() {
  return (
    <footer className="flex w-full flex-col items-center justify-center gap-7 border-border border-t py-8 text-sm md:gap-10 md:py-16">
      {/* Nav Links */}
      <div className="flex flex-wrap items-center justify-center gap-7 md:flex-row md:gap-10">
        {settings.links.map((link) => (
          <Link key={link.title} href={link.href}>
            {link.title}
          </Link>
        ))}
      </div>

      {/* Social links */}
      <div className="flex flex-wrap items-center justify-center gap-7 md:flex-row md:gap-10">
        {settings.socialMedia.map((social, index) => (
          <Link title={social.title} key={index} href={social.href}>
            <social.icon />
          </Link>
        ))}
      </div>

      {/* copyright */}
      <p className="text-center">{settings.copyright}</p>
    </footer>
  );
}
