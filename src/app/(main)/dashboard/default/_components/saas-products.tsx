import { ArrowUpRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { createClient } from "@/lib/supabase/server";

const brl = (v: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(v || 0);

const statusVariant: Record<string, "default" | "secondary" | "outline"> = {
  ativo: "default",
  beta: "secondary",
  desenvolvimento: "outline",
  pausado: "outline",
};

export async function SaasProducts() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("saas_products")
    .select("slug,name,category,status,domain,vercel_url,clients,monthly_revenue,monthly_price")
    .order("sort_order", { ascending: true });

  const products = data ?? [];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Plataformas SaaS</CardTitle>
        <CardDescription>Clientes e receita por produto do ecossistema</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Produto</TableHead>
              <TableHead>Categoria</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Clientes</TableHead>
              <TableHead className="text-right">MRR</TableHead>
              <TableHead>Link</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((p) => (
              <TableRow key={p.slug}>
                <TableCell className="font-medium">{p.name}</TableCell>
                <TableCell className="text-muted-foreground">{p.category ?? "—"}</TableCell>
                <TableCell>
                  <Badge variant={statusVariant[p.status as string] ?? "outline"}>{p.status}</Badge>
                </TableCell>
                <TableCell className="text-right tabular-nums">
                  {new Intl.NumberFormat("pt-BR").format(p.clients || 0)}
                </TableCell>
                <TableCell className="text-right tabular-nums">{brl(Number(p.monthly_revenue || 0))}</TableCell>
                <TableCell>
                  {p.vercel_url ? (
                    <a
                      href={p.vercel_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-primary hover:underline"
                    >
                      abrir <ArrowUpRight className="size-3" />
                    </a>
                  ) : (
                    <span className="text-muted-foreground">—</span>
                  )}
                </TableCell>
              </TableRow>
            ))}
            {products.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="text-center text-muted-foreground">
                  Nenhum produto cadastrado.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
