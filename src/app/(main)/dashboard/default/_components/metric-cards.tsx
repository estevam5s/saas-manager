import { Boxes, DollarSign, TrendingUp, Users, Wallet } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { createClient } from "@/lib/supabase/server";

const brl = (v: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(v || 0);
const num = (v: number) => new Intl.NumberFormat("pt-BR").format(v || 0);

export async function MetricCards() {
  const supabase = await createClient();
  const { data: products } = await supabase
    .from("saas_products")
    .select("status,clients,monthly_revenue,monthly_cost,monthly_price");

  const list = products ?? [];
  const mrr = list.reduce((s, p) => s + Number(p.monthly_revenue || 0), 0);
  const clients = list.reduce((s, p) => s + Number(p.clients || 0), 0);
  const profit = list.reduce((s, p) => s + (Number(p.monthly_revenue || 0) - Number(p.monthly_cost || 0)), 0);
  const activeProducts = list.filter((p) => p.status === "ativo").length;
  const arr = mrr * 12;

  const cards = [
    {
      icon: DollarSign,
      label: "MRR total",
      value: brl(mrr),
      hint: `ARR estimado ${brl(arr)}`,
      badge: "Consolidado",
    },
    {
      icon: Users,
      label: "Clientes totais",
      value: num(clients),
      hint: "Somatório de todos os SaaS",
      badge: `${list.length} produtos`,
    },
    {
      icon: Boxes,
      label: "Produtos ativos",
      value: num(activeProducts),
      hint: `${list.length - activeProducts} em desenvolvimento`,
      badge: "Portfólio",
    },
    {
      icon: Wallet,
      label: "Lucro mensal",
      value: brl(profit),
      hint: "Receita menos custos operacionais",
      badge: "Líquido",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 *:data-[slot=card]:bg-linear-to-t *:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card *:data-[slot=card]:shadow-xs xl:grid-cols-4 dark:*:data-[slot=card]:bg-card">
      {cards.map((c) => (
        <Card key={c.label}>
          <CardHeader>
            <CardTitle>
              <div className="flex size-7 items-center justify-center rounded-lg border bg-muted text-muted-foreground">
                <c.icon className="size-4" />
              </div>
            </CardTitle>
            <CardDescription>{c.label}</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-1">
            <div className="flex flex-wrap items-center gap-2">
              <div className="font-medium text-3xl tabular-nums leading-none tracking-tight">{c.value}</div>
              <Badge>
                <TrendingUp className="size-3" />
                {c.badge}
              </Badge>
            </div>
            <p className="text-muted-foreground text-sm">{c.hint}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
