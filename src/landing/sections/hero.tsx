"use client";

import Image from "next/image";
import Link from "next/link";

import { ArrowRight, Star } from "lucide-react";

import FadeEffect from "@/landing/components/fade-effect";
import Navbar from "@/landing/components/navbar";
import SlideEffect from "@/landing/components/slide-effect";
import TextBlurEffect from "@/landing/components/text-blur-effect";
import { AnimatedTooltip } from "@/landing/components/ui/animated-tooltip";
import { Button } from "@/landing/components/ui/button";

const settings = {
  headline: "Gestão completa para produtos SaaS",
  subheadline:
    "Acompanhe assinaturas, clientes, receita recorrente, planos, cobrança e métricas de crescimento em um painel único para operar seu SaaS com clareza.",
  mainCTA: {
    content: "abrir dashboard",
    href: "/dashboard/default",
  },
  secondaryCTA: {
    content: "ver recursos",
    href: "#features",
  },
  illustration: "/illustration.svg",
  reviews: [
    {
      name: "Ana Martins",
      designation: "Head de Produto",
      image:
        "https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=3387&q=80",
    },
    {
      name: "Bruno Alves",
      designation: "Gerente de Receita",
      image:
        "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YXZhdGFyfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    {
      name: "Carla Souza",
      designation: "Analista de Dados",
      image:
        "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8YXZhdGFyfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    {
      name: "Daniel Lima",
      designation: "Customer Success",
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGF2YXRhcnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    {
      name: "Marina Costa",
      designation: "Operações SaaS",
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=3540&q=80",
    },
  ],
};

export default function Hero() {
  return (
    <div className="relative z-50 space-y-12 md:space-y-20 lg:space-y-28">
      <Navbar />

      <section className="flex flex-col items-center gap-8 text-center lg:gap-11">
        {/* Headline */}
        <h1 className="font-medium text-4xl text-black leading-none tracking-tight md:text-6xl lg:text-hero xl:max-w-3/4">
          <TextBlurEffect className="bg-gradient-to-b from-black to-black/60 bg-clip-text text-transparent">
            {settings.headline}
          </TextBlurEffect>
        </h1>

        {/* Sub-headline */}
        <SlideEffect delay={0} className="mx-auto px-6 text-sm sm:px-10 md:max-w-3/4 md:px-0 lg:text-base">
          {settings.subheadline}
        </SlideEffect>

        {/* CTA */}
        <SlideEffect className="flex w-full flex-col items-center justify-center gap-8 md:w-fit md:gap-5">
          {/* Buttons */}
          <div className="mt-1 flex w-full flex-col items-center justify-center gap-3 md:flex-row md:gap-4">
            <Link href={settings.mainCTA.href} className="w-full">
              <Button size="lg" className="hidden w-full capitalize lg:flex">
                {settings.mainCTA.content}
                <ArrowRight />
              </Button>

              <Button size="default" className="flex w-full capitalize lg:hidden">
                {settings.mainCTA.content}
                <ArrowRight />
              </Button>
            </Link>

            <Link href={settings.secondaryCTA.href} className="w-full">
              <Button size="lg" className="hidden w-full capitalize lg:flex" variant="secondary">
                {settings.secondaryCTA.content}
              </Button>

              <Button size="default" className="flex w-full capitalize lg:hidden" variant="secondary">
                {settings.secondaryCTA.content}
              </Button>
            </Link>
          </div>

          {/* Reviews */}
          <div className="flex flex-col justify-center gap-2 md:flex-row md:gap-5">
            <AnimatedTooltip items={settings.reviews} />

            <div className="flex flex-col items-center justify-center gap-1 md:items-start md:gap-2">
              <div className="flex gap-px">
                <Star size={16} fill="oklch(0.795 0.184 86.047)" className="text-yellow-500" />
                <Star size={16} fill="oklch(0.795 0.184 86.047)" className="text-yellow-500" />
                <Star size={16} fill="oklch(0.795 0.184 86.047)" className="text-yellow-500" />
                <Star size={16} fill="oklch(0.795 0.184 86.047)" className="text-yellow-500" />
                <Star size={16} fill="oklch(0.795 0.184 86.047)" className="text-yellow-500" />
              </div>

              <span className="text-xs">Usado por mais de 500 times SaaS</span>
            </div>
          </div>
        </SlideEffect>

        {/* Illustration */}
        <SlideEffect className="relative" isSpring={false} duration={1.3}>
          <Image
            src={settings.illustration}
            alt="Painel de gestão SaaS"
            width={1920}
            height={1080}
            priority
            loading="eager"
          />
          <FadeEffect />
        </SlideEffect>
      </section>
    </div>
  );
}
