import { NextResponse, type NextRequest } from "next/server";

import { createServerClient } from "@supabase/ssr";

const LOGIN_PATH = "/auth/v1/login";

export async function middleware(request: NextRequest) {
  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
        },
      },
    },
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { pathname } = request.nextUrl;
  const isAuthRoute = pathname.startsWith("/auth");

  // Clientes (role != admin) não acessam os módulos de gestão do admin → vão p/ planos
  const ADMIN_ONLY = ["/dashboard/default", "/dashboard/finance", "/dashboard/analytics", "/dashboard/products", "/dashboard/crm", "/dashboard/users", "/dashboard/roles", "/dashboard/logistics", "/dashboard/offers", "/dashboard/incidents", "/dashboard/invoice"];

  // Protege as rotas internas: sem sessão → login
  if (pathname.startsWith("/dashboard") && !user) {
    return NextResponse.redirect(new URL(LOGIN_PATH, request.url));
  }

  // Roteamento por papel: customer não entra nos módulos admin
  if (user && ADMIN_ONLY.some((p) => pathname === p || pathname.startsWith(p + "/"))) {
    const role = (user.app_metadata as any)?.role;
    if (role !== "admin") {
      return NextResponse.redirect(new URL("/dashboard/billing", request.url));
    }
  }

  // Já logado e indo para login/registro → vai para o painel adequado
  if (isAuthRoute && user) {
    const role = (user.app_metadata as any)?.role;
    return NextResponse.redirect(new URL(role === "admin" ? "/dashboard/default" : "/dashboard/billing", request.url));
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
};
