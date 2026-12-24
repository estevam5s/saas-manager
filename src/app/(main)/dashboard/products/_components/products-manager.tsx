"use client";

import { useState } from "react";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Pencil, Plus, RefreshCw, Trash2, ExternalLink } from "lucide-react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect } from "@/components/ui/native-select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { createClient } from "@/lib/supabase/client";

type Product = Record<string, any>;

const EMPTY: Product = {
  slug: "",
  name: "",
  description: "",
  category: "",
  status: "ativo",
  domain: "",
  vercel_url: "",
  repo_url: "",
  supabase_ref: "",
  supabase_url: "",
  domain_renewal_date: "",
  monthly_price: 0,
  yearly_price: 0,
  lifetime_price: 0,
  clients: 0,
  monthly_revenue: 0,
  monthly_cost: 0,
  social: {},
};

const brl = (v: number) => new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(v || 0);

export function ProductsManager({
  products,
  planName,
  saasLimit,
  saasUsed,
  canAddSaas = true,
}: {
  products: Product[];
  planName?: string;
  saasLimit?: number | null;
  saasUsed?: number;
  canAddSaas?: boolean;
}) {
  const router = useRouter();
  const supabase = createClient();
  const [refreshing, setRefreshing] = useState(false);
  const [open, setOpen] = useState(false);

  async function refreshMetrics() {
    setRefreshing(true);
    try {
      const res = await fetch("/api/refresh-metrics", { method: "POST" });
      const data = await res.json();
      if (data.ok) {
        toast.success("Métricas atualizadas (clientes reais de cada SaaS).");
        router.refresh();
      } else {
        toast.error("Não foi possível atualizar", { description: data.error ?? "" });
      }
    } finally {
      setRefreshing(false);
    }
  }
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState<Product>(EMPTY);
  const isEdit = Boolean(form.id);

  const set = (k: string, v: any) => setForm((f) => ({ ...f, [k]: v }));
  const setSocial = (k: string, v: string) => setForm((f) => ({ ...f, social: { ...(f.social || {}), [k]: v } }));

  function openNew() {
    setForm(EMPTY);
    setOpen(true);
  }
  function openEdit(p: Product) {
    setForm({ ...EMPTY, ...p, domain_renewal_date: p.domain_renewal_date ?? "", social: p.social ?? {} });
    setOpen(true);
  }

  async function save() {
    if (!form.name || !form.slug) {
      toast.error("Nome e slug são obrigatórios.");
      return;
    }
    setSaving(true);
    try {
      const payload: Product = {
        slug: form.slug,
        name: form.name,
        description: form.description || null,
        category: form.category || null,
        status: form.status,
        domain: form.domain || null,
        vercel_url: form.vercel_url || null,
        repo_url: form.repo_url || null,
        supabase_ref: form.supabase_ref || null,
        supabase_url: form.supabase_url || null,
        domain_renewal_date: form.domain_renewal_date || null,
        monthly_price: Number(form.monthly_price) || 0,
        yearly_price: Number(form.yearly_price) || 0,
        lifetime_price: Number(form.lifetime_price) || 0,
        clients: Number(form.clients) || 0,
        monthly_revenue: Number(form.monthly_revenue) || 0,
        monthly_cost: Number(form.monthly_cost) || 0,
        social: form.social || {},
      };
      const { error } = isEdit
        ? await supabase.from("saas_products").update(payload).eq("id", form.id)
        : await supabase.from("saas_products").insert(payload);
      if (error) {
        toast.error("Erro ao salvar", { description: error.message });
        return;
      }
      toast.success(isEdit ? "Produto atualizado." : "Produto criado.");
      setOpen(false);
      router.refresh();
    } finally {
      setSaving(false);
    }
  }

  async function remove(p: Product) {
    if (!confirm(`Remover "${p.name}"? Esta ação não pode ser desfeita.`)) return;
    const { error } = await supabase.from("saas_products").delete().eq("id", p.id);
    if (error) {
      toast.error("Erro ao remover", { description: error.message });
      return;
    }
    toast.success("Produto removido.");
    router.refresh();
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">Produtos SaaS</h2>
          <p className="text-muted-foreground text-sm">
            {products.length} produto(s) no ecossistema
            {planName && (
              <>
                {" · "}
                <span className="font-medium">Plano {planName}</span>
                {saasLimit != null ? ` (${saasUsed ?? products.length}/${saasLimit})` : " · ilimitado"}
              </>
            )}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={refreshMetrics} disabled={refreshing}>
            <RefreshCw className={`size-4 ${refreshing ? "animate-spin" : ""}`} /> Atualizar métricas
          </Button>
          <Button onClick={openNew} disabled={!canAddSaas} title={!canAddSaas ? "Limite do plano atingido — faça upgrade" : undefined}>
            <Plus className="size-4" /> Novo produto
          </Button>
        </div>
      </div>

      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Produto</TableHead>
              <TableHead>Categoria</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Clientes</TableHead>
              <TableHead className="text-right">MRR</TableHead>
              <TableHead>Renovação domínio</TableHead>
              <TableHead className="text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((p) => (
              <TableRow key={p.id}>
                <TableCell>
                  <Link href={`/dashboard/products/${p.slug}`} className="font-medium hover:underline">
                    {p.name}
                  </Link>
                  <div className="text-muted-foreground flex items-center gap-1 text-xs">
                    {p.domain || p.vercel_url || p.slug}
                    {p.vercel_url && (
                      <a href={p.vercel_url} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="size-3" />
                      </a>
                    )}
                  </div>
                </TableCell>
                <TableCell className="text-muted-foreground">{p.category ?? "—"}</TableCell>
                <TableCell>
                  <Badge variant={p.status === "ativo" ? "default" : "outline"}>{p.status}</Badge>
                </TableCell>
                <TableCell className="text-right tabular-nums">
                  {new Intl.NumberFormat("pt-BR").format(p.clients || 0)}
                </TableCell>
                <TableCell className="text-right tabular-nums">{brl(Number(p.monthly_revenue || 0))}</TableCell>
                <TableCell className="text-muted-foreground">
                  {p.domain_renewal_date ? new Date(p.domain_renewal_date).toLocaleDateString("pt-BR") : "—"}
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-1">
                    <Button size="icon" variant="ghost" onClick={() => openEdit(p)}>
                      <Pencil className="size-4" />
                    </Button>
                    <Button size="icon" variant="ghost" onClick={() => remove(p)}>
                      <Trash2 className="size-4 text-destructive" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
            {products.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} className="text-muted-foreground text-center">
                  Nenhum produto. Clique em “Novo produto”.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>{isEdit ? "Editar produto" : "Novo produto"}</DialogTitle>
            <DialogDescription>Informações completas do SaaS.</DialogDescription>
          </DialogHeader>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Field label="Nome*">
              <Input value={form.name} onChange={(e) => set("name", e.target.value)} />
            </Field>
            <Field label="Slug*">
              <Input value={form.slug} onChange={(e) => set("slug", e.target.value)} placeholder="meu-saas" />
            </Field>
            <Field label="Categoria">
              <Input value={form.category ?? ""} onChange={(e) => set("category", e.target.value)} placeholder="Educação, CRM…" />
            </Field>
            <Field label="Status">
              <NativeSelect className="w-full" value={form.status} onChange={(e) => set("status", e.target.value)}>
                <option value="ativo">Ativo</option>
                <option value="beta">Beta</option>
                <option value="desenvolvimento">Desenvolvimento</option>
                <option value="pausado">Pausado</option>
              </NativeSelect>
            </Field>
            <Field label="Descrição" full>
              <Textarea value={form.description ?? ""} onChange={(e) => set("description", e.target.value)} rows={2} />
            </Field>
            <Field label="Domínio">
              <Input value={form.domain ?? ""} onChange={(e) => set("domain", e.target.value)} placeholder="meu-saas.com.br" />
            </Field>
            <Field label="Renovação do domínio">
              <Input type="date" value={form.domain_renewal_date ?? ""} onChange={(e) => set("domain_renewal_date", e.target.value)} />
            </Field>
            <Field label="URL Vercel">
              <Input value={form.vercel_url ?? ""} onChange={(e) => set("vercel_url", e.target.value)} />
            </Field>
            <Field label="Repositório (GitHub)">
              <Input value={form.repo_url ?? ""} onChange={(e) => set("repo_url", e.target.value)} />
            </Field>
            <Field label="Supabase ref">
              <Input value={form.supabase_ref ?? ""} onChange={(e) => set("supabase_ref", e.target.value)} />
            </Field>
            <Field label="Supabase URL">
              <Input value={form.supabase_url ?? ""} onChange={(e) => set("supabase_url", e.target.value)} />
            </Field>
            <Field label="Preço mensal (R$)">
              <Input type="number" step="0.01" value={form.monthly_price} onChange={(e) => set("monthly_price", e.target.value)} />
            </Field>
            <Field label="Preço anual (R$)">
              <Input type="number" step="0.01" value={form.yearly_price} onChange={(e) => set("yearly_price", e.target.value)} />
            </Field>
            <Field label="Vitalício (R$)">
              <Input type="number" step="0.01" value={form.lifetime_price} onChange={(e) => set("lifetime_price", e.target.value)} />
            </Field>
            <Field label="Clientes">
              <Input type="number" value={form.clients} onChange={(e) => set("clients", e.target.value)} />
            </Field>
            <Field label="Receita mensal (R$)">
              <Input type="number" step="0.01" value={form.monthly_revenue} onChange={(e) => set("monthly_revenue", e.target.value)} />
            </Field>
            <Field label="Custo mensal (R$)">
              <Input type="number" step="0.01" value={form.monthly_cost} onChange={(e) => set("monthly_cost", e.target.value)} />
            </Field>
            <Field label="Instagram">
              <Input value={form.social?.instagram ?? ""} onChange={(e) => setSocial("instagram", e.target.value)} />
            </Field>
            <Field label="LinkedIn">
              <Input value={form.social?.linkedin ?? ""} onChange={(e) => setSocial("linkedin", e.target.value)} />
            </Field>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)} disabled={saving}>
              Cancelar
            </Button>
            <Button onClick={save} disabled={saving}>
              {saving ? "Salvando…" : isEdit ? "Salvar alterações" : "Criar produto"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function Field({ label, children, full }: { label: string; children: React.ReactNode; full?: boolean }) {
  return (
    <div className={`flex flex-col gap-1.5 ${full ? "sm:col-span-2" : ""}`}>
      <Label className="text-xs">{label}</Label>
      {children}
    </div>
  );
}
