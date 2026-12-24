"use client";

import { useEffect, useState } from "react";

import Link from "next/link";

import { AlignJustify, X } from "lucide-react";
import { AnimatePresence } from "motion/react";
import * as motion from "motion/react-m";

import { createClient } from "@/lib/supabase/client";

import Logo from "./logo";
import { Button } from "./ui/button";

const settings = {
  navLinks: [
    { name: "início", href: "/" },
    { name: "recursos", href: "#features" },
    { name: "planos", href: "#pricing" },
    { name: "clientes", href: "#testimonials" },
    { name: "FAQ", href: "#faq" },
  ],
  cta: {
    content: "criar conta",
    href: "/auth/v1/register",
  },
  login: {
    content: "entrar",
    href: "/auth/v1/login",
  },
};

export default function Navbar() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [loggedIn, setLoggedIn] = useState<boolean | null>(null);

  useEffect(() => {
    createClient()
      .auth.getUser()
      .then(({ data }) => setLoggedIn(!!data.user));
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="flex h-fit w-full items-center justify-between py-4">
      {/* Logo */}
      <Link href="/" title="Início" id="Logo">
        <Logo />
      </Link>

      {/* desktop menu */}
      <div className="hidden items-center justify-center gap-5 md:flex">
        {/* Nav Links */}
        <ul className="flex select-none items-center justify-center gap-5 font-medium text-black text-link">
          {settings.navLinks.map((link) => (
            <li key={link.name}>
              <Link href={link.href} title={link.name} className="capitalize transition-all hover:opacity-80">
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* Call To Action */}
        {loggedIn ? (
          <Link href="/dashboard/default" title="Dashboard">
            <Button>Ir para o Dashboard</Button>
          </Link>
        ) : (
          <>
            <Link href={settings.login.href} title={settings.login.content} className="font-medium capitalize transition-all hover:opacity-80">
              {settings.login.content}
            </Link>
            <Link href={settings.cta.href} title={settings.cta.content}>
              <Button className="capitalize">{settings.cta.content}</Button>
            </Link>
          </>
        )}
      </div>

      {/* mobile only - burger menu icon */}
      <motion.div
        initial={{ scale: 1, y: 0 }}
        whileTap={{ scale: 0.8 }}
        transition={{ duration: 0.3 }}
        className="flex cursor-pointer bg-white text-black shadow-none md:hidden"
        onClick={toggleMenu}
      >
        {!isOpen && <AlignJustify size={20} />}
        {isOpen && <X size={20} />}
      </motion.div>

      {/* mobile only - menu container with AnimatePresence for exit animations */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 1, y: -20 }}
            animate={{ height: "100vh", opacity: 1, y: 0 }}
            exit={{ height: 0, opacity: 1, y: -20 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-16 left-0 z-50 flex w-full flex-col overflow-hidden bg-white md:hidden"
          >
            <div className="flex flex-col space-y-6 p-6">
              <ul className="flex select-none flex-col space-y-2 font-medium text-base text-black">
                {settings.navLinks.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} title={link.name} onClick={toggleMenu} className="block py-2 capitalize">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>

              <Link href={settings.cta.href} title={settings.cta.content} onClick={toggleMenu}>
                <Button className="w-full capitalize">{settings.cta.content}</Button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
