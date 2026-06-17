"use client";

import { CircleCheck } from "lucide-react";

import Card from "@/landing/components/card";
import SlideEffect from "@/landing/components/slide-effect";
import { Button } from "@/landing/components/ui/button";

const settings = {
  title: "Planos",
  description:
    "Escolha o plano ideal para acompanhar produtos, clientes, assinaturas e receita recorrente conforme seu SaaS cresce.",
  plan_1: {
    planName: "essencial",
    price: 49,
    currency: "R$",
    description: "Para SaaS em validação que precisam organizar clientes e assinaturas.",
    cta: "abrir dashboard",
    features: [
      "Até 3 produtos SaaS",
      "Clientes e assinaturas",
      "Métricas de MRR",
      "Status de cobrança",
      "Tabela de planos",
      "Exportação CSV",
      "Dashboard principal",
    ],
  },
  plan_2: {
    planName: "crescimento",
    price: 149,
    currency: "R$",
    description: "Para times que precisam acompanhar expansão, retenção e operação comercial.",
    cta: "abrir dashboard",
    features: [
      "Produtos ilimitados",
      "Funis de ativação",
      "Segmentação por plano",
      "Papéis e permissões",
      "Relatórios automáticos",
      "Indicadores de churn",
      "Suporte prioritário",
    ],
  },
  plan_3: {
    planName: "enterprise",
    price: 399,
    currency: "R$",
    description: "Para operações SaaS com múltiplas áreas, integrações e governança.",
    cta: "abrir dashboard",
    features: [
      "Integrações sob demanda",
      "SSO e auditoria",
      "Acesso a dados brutos",
      "Onboarding assistido",
      "Treinamento da equipe",
      "SLA dedicado",
    ],
  },
};

export default function Pricing() {
  return (
    <div id="pricing" className="mx-auto space-y-6 text-center sm:space-y-7 md:space-y-8 lg:space-y-10">
      {/* Title */}
      <SlideEffect>
        <h2 className="bg-gradient-to-b from-black to-black/60 bg-clip-text font-medium text-2xl text-transparent capitalize leading-normal md:text-4xl lg:text-header">
          {settings.title}
        </h2>
      </SlideEffect>

      {/* Description */}
      <SlideEffect className="mx-auto w-full px-2 text-sm sm:px-10 md:max-w-3/4 md:px-0 lg:text-base">
        {settings.description}
      </SlideEffect>

      {/* Pricing Plans */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* plan 1 */}
        <SlideEffect isSpring={false} delay={0.1} className="text-base">
          <Card className="bg-white">
            <div className="text-start text-black capitalize">{settings.plan_1.planName}</div>
            <div className="flex items-baseline gap-1">
              <span className="font-medium text-4xl text-black">
                {settings.plan_1.currency}
                {settings.plan_1.price}
              </span>
              <span className="text-sm">/mês</span>
            </div>
            <Button className="w-full">{settings.plan_1.cta}</Button>
            <div className="space-y-6 text-start">
              <p className="text-black text-sm">{settings.plan_1.description}</p>

              <div className="flex flex-col items-start gap-4 text-sm">
                {settings.plan_1.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CircleCheck className="text-primary" size={16} />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </SlideEffect>

        {/* plan 2 */}
        <SlideEffect isSpring={false} delay={0.2} className="flex flex-col gap-6 text-base">
          <Card className="bg-secondary">
            <div className="flex w-full items-center justify-between gap-2">
              <div className="text-start text-black capitalize">{settings.plan_2.planName}</div>
              <div className="rounded-full bg-accent px-2 py-1 text-black text-xs capitalize">mais popular</div>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="font-medium text-4xl text-black">
                {settings.plan_2.currency}
                {settings.plan_2.price}
              </span>
              <span className="text-sm">/mês</span>
            </div>
            <Button className="w-full">{settings.plan_2.cta}</Button>
            <div className="space-y-6 text-start">
              <p className="text-black text-sm">{settings.plan_2.description}</p>

              <div className="flex flex-col items-start gap-4 text-sm">
                {settings.plan_2.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CircleCheck className="text-primary" size={16} />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </SlideEffect>

        {/* plan 3 */}
        <SlideEffect isSpring={false} delay={0.3} className="flex flex-col gap-6 text-base">
          <Card className="bg-white">
            <div className="text-start text-black capitalize">{settings.plan_3.planName}</div>
            <div className="flex items-baseline gap-1">
              <span className="font-medium text-4xl text-black">
                {settings.plan_3.currency}
                {settings.plan_3.price}
              </span>
              <span className="text-sm">/mês</span>
            </div>
            <Button className="w-full">{settings.plan_3.cta}</Button>
            <div className="space-y-6 text-start">
              <p className="text-black text-sm">{settings.plan_3.description}</p>

              <div className="flex flex-col items-start gap-4 text-sm">
                {settings.plan_3.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CircleCheck className="text-primary" size={16} />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </SlideEffect>
      </div>
    </div>
  );
}
