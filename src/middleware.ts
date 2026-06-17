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
  const isRegister = pathname.includes("/register");

  // Login-only: cadastro fica indisponível → manda para o login
  if (isRegister) {
    return NextResponse.redirect(new URL(LOGIN_PATH, request.url));
  }

  // Protege as rotas internas: sem sessão → login
  if (pathname.startsWith("/dashboard") && !user) {
    return NextResponse.redirect(new URL(LOGIN_PATH, request.url));
  }

  // Já logado e indo para a tela de login → vai para o painel
  if (isAuthRoute && user) {
    return NextResponse.redirect(new URL("/dashboard/default", request.url));
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
};
