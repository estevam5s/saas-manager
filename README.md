<div align="center">

<img src="public/logo-icon.png" alt="Logo: SaaS Manager" width="120" />

# SaaS Manager: painel para administrar um portfólio de SaaS

**Produtos, métricas, finanças e assinaturas de vários SaaS num painel só.**

Base em Next.js 16 para acompanhar um conjunto de SaaS: catálogo de produtos, métricas lidas de cada Supabase, finanças, ofertas e registros, com assinatura pela Stripe. A interface parte do modelo aberto Studio Admin.

🔗 **Vitrine em uso:** [manager.sysresearch.com.br/vitrine](https://manager.sysresearch.com.br/vitrine) · **Modelo de origem:** [github.com/arhamkhnz/next-shadcn-admin-dashboard](https://github.com/arhamkhnz/next-shadcn-admin-dashboard)

> 🤝 **Vai continuar o projeto (você ou outro agente/dev)?** A versão que está no ar (Saastra) é outro projeto, `micro-saas-de-sucesso/saas-manager-dashboard`. Trabalhe lá para mudar a vitrine; este repositório é a base com o modelo completo.

<br/>

![Next.js 16](https://img.shields.io/badge/Next.js_16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-000000?style=for-the-badge&logo=shadcnui&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white)
![Stripe](https://img.shields.io/badge/Stripe-635BFF?style=for-the-badge&logo=stripe&logoColor=white)
![Biome](https://img.shields.io/badge/Biome-60A5FA?style=for-the-badge&logo=biome&logoColor=white)

</div>

---

## 📑 Sumário

1. [O que é](#-o-que-é)
2. [É um SaaS ou Micro-SaaS?](#-é-um-saas-ou-micro-saas)
3. [Visão geral em números](#-visão-geral-em-números)
4. [Como funciona](#-como-funciona)
5. [Telas](#-telas)
6. [Rotas de API](#-rotas-de-api)
7. [Banco de dados](#-banco-de-dados)
8. [Rodar no computador](#-rodar-no-computador)
9. [Problemas comuns](#-problemas-comuns)
10. [Estrutura de pastas](#-estrutura-de-pastas)
11. [Perguntas frequentes](#-perguntas-frequentes)
12. [Licença](#-licença)

---

## 🎯 O que é

Painel em Next.js 16 para administrar um portfólio de SaaS: catálogo, métricas lidas de cada Supabase, finanças, ofertas e assinatura pela Stripe com webhook. Interface baseada no modelo aberto Studio Admin.

---

## 🏷 É um SaaS ou Micro-SaaS?

**Base de SaaS**: tem planos, teste de 7 dias, checkout, portal de cobrança e webhook da Stripe.

---

## 📊 Visão geral em números

| Item | Quantidade |
|---|---|
| Arquivos no repositório | 362 |
| Linhas de código | 36.515 |
| Linguagens principais | TypeScript (telas), TypeScript, CSS, SQL |
| Telas (rotas de página) | 39 |
| Rotas de API | 6 |

Contagem de 25/12/2026, sem dependências nem arquivos gerados pela instalação.

---

## ⚡ Como funciona

```mermaid
flowchart LR
  U[Usuário] --> P[Painel Next.js]
  P --> S[(Supabase: produtos, métricas, finanças)]
  P -- checkout e portal --> T[Stripe]
  T -- webhook --> P
  R[/api/refresh-metrics/] -- consulta cada projeto --> S
```

1. Os produtos do portfólio ficam em `saas_products`.
2. `/api/refresh-metrics` consulta cada projeto e grava os números em `saas_metrics`.
3. O checkout cria a assinatura com teste grátis e o webhook da Stripe mantém o plano em dia.

---

## 🧩 Telas

| Grupo | Telas |
|---|---|
| Visão geral | padrão, analytics, CRM, finanças, produtividade |
| Portfólio | produtos (com página por produto), ofertas, incidentes |
| Conta | cobrança, perfil, usuários, papéis |
| Modelos do Studio Admin | academia, calendário, chat, comércio, faturas, kanban, logística, e-mail |
| Públicas | início, termos e privacidade |

Várias telas do grupo de modelos vieram prontas com o Studio Admin e usam dados de exemplo. Ligue cada uma ao banco antes de confiar nos números.

---

## 🧭 Rotas de API

| Rota | O que faz |
|---|---|
| `/api/checkout` | cria a sessão de pagamento com teste grátis |
| `/api/portal` | abre o portal de cobrança da Stripe |
| `/api/webhook` | recebe os avisos da Stripe |
| `/api/refresh-metrics` | atualiza os números dos projetos |
| `/api/telegram` | integração com o Telegram |
| `/api/track` | registra visitas |

---

## 💾 Banco de dados

`database/01-schema.sql` cria `profiles`, `saas_products`, `saas_env_vars`, `saas_metrics`, `saas_finances`, `saas_offers` e `saas_logs`. `database/02-seed.sql` traz os dados iniciais. Confira as regras de acesso (RLS) de `saas_env_vars` antes de guardar qualquer segredo.

---

## 💻 Rodar no computador

```bash
npm install
npm run dev      # http://localhost:3000
npm run check    # estilo e erros com o Biome
npm run build
```

Variáveis: endereço e chave pública do Supabase, `STRIPE_SECRET_KEY`, segredo do webhook e `TRIAL_DAYS` (7 se não for informado). Nunca envie o `.env` ao GitHub.

---

## 🩹 Problemas comuns

| Sintoma | Causa e solução |
|---|---|
| Checkout responde 401 | a pessoa não está logada |
| `price_not_configured` | o plano está sem o preço da Stripe em `plans` |
| `no_customer` ao abrir o portal | a conta ainda não assinou nada |

---

## 📁 Estrutura de pastas

```text
src/app/(external)/        página pública
src/app/(main)/dashboard/  telas do painel
src/app/api/               rotas do servidor
src/lib/                   Supabase, planos e preferências
database/                  tabelas e dados iniciais
media/                     imagens do modelo
```

---

## ❓ Perguntas frequentes

**Este é o código da vitrine que está no ar?**
Não. A vitrine sai de `micro-saas-de-sucesso/saas-manager-dashboard`.

**Os gráficos mostram dados reais?**
As telas ligadas ao banco, sim. As que vieram do modelo mostram exemplos.

**Posso usar em outro projeto?**
Sim, respeitando a licença MIT do modelo.

---

## 📄 Licença

MIT. O modelo Studio Admin é de Mohammed Arham Khan; o aviso dele está no arquivo [LICENSE](LICENSE) e precisa ser mantido.

---

<div align="center">

Feito por [Estevam Souza](https://www.estevamsouza.com.br)

</div>
