import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  const ownerEmail = process.env.AIVORA_OWNER_EMAIL?.trim().toLowerCase();
  const path = request.nextUrl.pathname;

  const redirect = (destination: string, source?: NextResponse) => {
    const response = NextResponse.redirect(new URL(destination, request.url));
    source?.cookies.getAll().forEach((cookie) => response.cookies.set(cookie));
    response.headers.set("Cache-Control", "private, no-store");
    return response;
  };

  if (path === "/setup-required") return NextResponse.next();
  if (!supabaseUrl || !publishableKey || !ownerEmail) return redirect("/setup-required");

  let response = NextResponse.next({ request });
  const supabase = createServerClient(supabaseUrl, publishableKey, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(cookiesToSet, headers) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
        Object.entries(headers).forEach(([name, value]) => response.headers.set(name, value));
      },
    },
  });

  const { data: { user } } = await supabase.auth.getUser();
  const isOwner = user?.email?.trim().toLowerCase() === ownerEmail;

  if (path === "/login") {
    if (isOwner) return redirect("/", response);
    if (user) return redirect("/access-denied", response);
    response.headers.set("Cache-Control", "private, no-store");
    return response;
  }
  if (path === "/access-denied") {
    if (isOwner) return redirect("/", response);
    response.headers.set("Cache-Control", "private, no-store");
    return response;
  }
  if (!isOwner) return redirect(user ? "/access-denied" : "/login", response);

  response.headers.set("Cache-Control", "private, no-store");
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
};
