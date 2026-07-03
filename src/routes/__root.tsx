import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { Toaster } from "sonner";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { LeadSpineProvider } from "../lib/lead-spine";
import { SiteNav } from "../components/site/SiteNav";
import { SiteFooter } from "../components/site/SiteFooter";
import { Chatbot } from "../components/site/Chatbot";

function NotFoundComponent() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <span className="mono-eyebrow">404</span>
        <h1 className="mt-3 font-display text-4xl italic">Page not found</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          This page hasn't been built in the prototype. Head back home or try a listing.
        </p>
        <Link to="/" className="mt-6 inline-block bg-foreground px-5 py-2.5 text-sm font-semibold text-background">
          Return home
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-2xl italic">Something went wrong.</h1>
        <p className="mt-2 text-sm text-muted-foreground">Refresh or head back home.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="bg-foreground px-4 py-2 text-sm font-semibold text-background"
          >
            Try again
          </button>
          <a href="/" className="border border-input px-4 py-2 text-sm font-semibold">Go home</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Primo Properties — Professional Property People, Pretoria & Ballito" },
      {
        name: "description",
        content:
          "Primo Properties: property management, community scheme administration, sales, leasing & utility management across Pretoria and the Dolphin Coast.",
      },
      { property: "og:title", content: "Primo Properties — Professional Property People" },
      {
        property: "og:description",
        content:
          "Integrated property infrastructure across Pretoria and the Dolphin Coast — management, community schemes, sales, leasing.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Playfair+Display:ital,wght@1,500;1,600;1,700&family=JetBrains+Mono:wght@400;500&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <LeadSpineProvider>
        <SiteNav />
        <main>
          <Outlet />
        </main>
        <SiteFooter />
        <Chatbot />
        <Toaster position="top-right" theme="light" richColors />
      </LeadSpineProvider>
    </QueryClientProvider>
  );
}
