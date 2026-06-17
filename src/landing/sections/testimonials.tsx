"use client";

import Badge from "@/landing/components/badge";
import SlideEffect from "@/landing/components/slide-effect";
import TextRevealEffect from "@/landing/components/text-reveal-effect";
import { AnimatedTestimonials } from "@/landing/components/ui/animated-testimonials";

const settings = {
  badge: {
    number: 5,
    text: "clientes satisfeitos",
  },
  title: "Times SaaS que operam com clareza",
  description:
    "Empresas usam o painel para alinhar produto, receita e sucesso do cliente em torno dos mesmos indicadores.",
  testimonials: [
    {
      quote:
        "Conseguimos enxergar MRR, inadimplência e evolução de clientes em uma única tela. A rotina de produto ficou muito mais objetiva.",
      name: "Sarah Chen",
      designation: "Gerente de Produto na TechFlow",
      src: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=3560&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      quote:
        "A implantação foi direta e o dashboard virou nossa referência diária para decisões de crescimento e retenção.",
      name: "Michael Rodriguez",
      designation: "CTO na InnovateSphere",
      src: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      quote:
        "O time de operações deixou de consolidar planilhas manualmente. Agora todos acompanham clientes, planos e cobrança no mesmo lugar.",
      name: "Emily Watson",
      designation: "Diretora de Operações na CloudScale",
      src: "https://images.unsplash.com/photo-1623582854588-d60de57fa33f?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      quote:
        "Os recursos de segmentação e status de assinatura ajudaram nosso time a priorizar contas com maior risco de churn.",
      name: "James Kim",
      designation: "Líder de Engenharia na DataPro",
      src: "https://images.unsplash.com/photo-1636041293178-808a6762ab39?q=80&w=3464&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      quote:
        "A visão por plano e receita recorrente trouxe previsibilidade para as discussões entre produto, vendas e financeiro.",
      name: "Lisa Thompson",
      designation: "VP de Tecnologia na FutureNet",
      src: "https://images.unsplash.com/photo-1624561172888-ac93c696e10c?q=80&w=2592&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
  ],
};

export default function Testimonials() {
  return (
    <div id="testimonials" className="mx-auto space-y-6 text-center sm:space-y-7 md:space-y-8 lg:space-y-10">
      {/* Badge */}
      <SlideEffect>
        <Badge number={settings.badge.number} text={settings.badge.text} />
      </SlideEffect>

      {/* Title */}
      <TextRevealEffect className="bg-gradient-to-b from-black to-black/60 bg-clip-text font-medium text-2xl text-transparent leading-normal md:text-4xl lg:text-header">
        {settings.title}
      </TextRevealEffect>

      {/* Description */}
      <SlideEffect className="mx-auto w-full px-2 text-sm sm:px-10 md:max-w-3/4 md:px-0 lg:text-base">
        {settings.description}
      </SlideEffect>

      {/* Testimonials */}
      <SlideEffect>
        <AnimatedTestimonials autoplay testimonials={settings.testimonials} />
      </SlideEffect>
    </div>
  );
}
