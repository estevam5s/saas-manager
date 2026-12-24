import Link from "next/link";

import { ArrowLeft, ArrowUpRight, Database, GitBranch } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { createClient } from "@/lib/supabase/server";

import { SaasAccessForm } from "./_components/saas-access";

const brl = (v: number) => new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(v || 0);
const mb = (bytes: number) => `${(bytes / 1024 / 1024).toFixed(1)} MB`;
const FREE_LIMIT = 500 * 1024 * 1024; // 500MB tier free Supabase

async function fetchStorage(ref?: string, token?: string) {
  if (!ref || !token) return null;
  try {
    const res = await fetch(`https://api.supabase.com/v1/projects/${ref}/database/query`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        query:
          "select pg_database_size(current_database()) as size, (select count(*) from information_schema.tables where table_schema='public') as tables",
      }),
      cache: "no-store",
    });
    if (!res.ok) return { error: `HTTP ${res.status}` };
    const rows = await res.json();
    return rows?.[0] ?? null;
  } catch (e: any) {
    return { error: e.message };
  }
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const supabase = await createClient();
  const { data: product } = await supabase.from("saas_products").select("*").eq("slug", slug).maybeSingle();
  if (!product) {
    return <div className="p-6">Produto não encontrado.</div>;
  }
  const { data: envRows } = await supabase.from("saas_env_vars").select("key,value").eq("product_id", product.id);
  const env: Record<string, string> = Object.fromEntries((envRows ?? []).map((e) => [e.key, e.value]));

  const storage = await fetchStorage(product.supabase_ref, env.SUPABASE_MGMT_TOKEN);
  const usedPct = storage?.size ? Math.min(100, (Number(storage.size) / FREE_LIMIT) * 100) : 0;

  const url = product.vercel_url || (product.domain ? `https://${product.domain}` : null);

  return (
    <div className="@container/main flex flex-col gap-4 md:gap-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button asChild variant="ghost" size="icon">
            <Link href="/dashboard/products">
              <ArrowLeft className="size-4" />
            </Link>
          </Button>
          <div>
            <h1 className="text-2xl tracking-tight">{product.name}</h1>
            <p className="text-muted-foreground text-sm">{product.description}</p>
          </div>
        </div>
        <Badge variant={product.status === "ativo" ? "default" : "outline"}>{product.status}</Badge>
      </div>

      {url && (
        <Card className="overflow-hidden">
          <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto]">
            <div className="overflow-hidden border-b sm:border-r sm:border-b-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`https://s.wordpress.com/mshots/v1/${encodeURIComponent(url)}?w=1000&h=480`}
                alt={`Prévia de ${product.name}`}
                className="bg-muted h-[260px] w-full object-cover object-top"
              />
            </div>
            <div className="flex flex-col justify-center gap-2 p-5">
              <div className="text-muted-foreground text-xs">Pré-visualização do site</div>
              <a href={url} target="_blank" rel="noopener noreferrer" className="text-primary inline-flex items-center gap-1 font-medium hover:underline">
                {product.domain || new URL(url).hostname} <ArrowUpRight className="size-4" />
              </a>
            </div>
          </div>
        </Card>
      )}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Storage Supabase */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="https://cdn.simpleicons.org/supabase/3FCF8E" alt="" className="size-5" />
              Supabase
            </CardTitle>
            <CardDescription>{product.supabase_ref ?? "sem projeto vinculado"}</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {storage && !storage.error ? (
              <>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Tabelas</span>
                  <span className="font-medium tabular-nums">{storage.tables}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Armazenamento usado</span>
                  <span className="font-medium tabular-nums">{mb(Number(storage.size))}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Total (tier free)</span>
                  <span className="font-medium tabular-nums">500 MB</span>
                </div>
                <div className="bg-muted h-2 w-full overflow-hidden rounded-full">
                  <div className="bg-primary h-full" style={{ width: `${usedPct}%` }} />
                </div>
                <p className="text-muted-foreground text-xs">{usedPct.toFixed(1)}% utilizado</p>
              </>
            ) : (
              <div className="text-muted-foreground flex items-center gap-2 text-sm">
                <Database className="size-4" />
                {storage?.error ? `Erro: ${storage.error}` : "Adicione o token de gerenciamento abaixo para ver o storage."}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Stripe / billing */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="https://cdn.simpleicons.org/stripe/635BFF" alt="" className="size-5" />
              Billing
            </CardTitle>
            <CardDescription>Preços do produto</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-2 text-sm">
            <Row label="Mensal" value={brl(Number(product.monthly_price || 0))} />
            <Row label="Anual" value={brl(Number(product.yearly_price || 0))} />
            <Row label="Vitalício" value={Number(product.lifetime_price) ? brl(Number(product.lifetime_price)) : "—"} />
            <Row label="Clientes" value={new Intl.NumberFormat("pt-BR").format(product.clients || 0)} />
            <Row label="MRR" value={brl(Number(product.monthly_revenue || 0))} />
          </CardContent>
        </Card>

        {/* Infra / links */}
        <Card>
          <CardHeader>
            <CardTitle>Infraestrutura</CardTitle>
            <CardDescription>Domínio, repositório e deploy</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-2 text-sm">
            <Row label="Categoria" value={product.category ?? "—"} />
            <Row label="Domínio" value={product.domain ?? "—"} />
            <Row label="Renovação domínio" value={product.domain_renewal_date ? new Date(product.domain_renewal_date).toLocaleDateString("pt-BR") : "—"} />
            {url && (
              <a href={url} target="_blank" rel="noopener noreferrer" className="text-primary inline-flex items-center gap-1 hover:underline">
                <ArrowUpRight className="size-3" /> abrir site
              </a>
            )}
            {product.repo_url && (
              <a href={product.repo_url} target="_blank" rel="noopener noreferrer" className="text-primary inline-flex items-center gap-1 hover:underline">
                <GitBranch className="size-3" /> repositório
              </a>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Acessos e variáveis</CardTitle>
          <CardDescription>Credenciais usadas só no servidor (token Supabase para ler o storage, conta Stripe)</CardDescription>
        </CardHeader>
        <CardContent>
          <SaasAccessForm productId={product.id} env={env} />
        </CardContent>
      </Card>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}
