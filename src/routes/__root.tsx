import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useLocation,
  useRouter,
  HeadContent,
  Scripts,
  useRouterState,
} from "@tanstack/react-router";
import { canonicalUrl, isNoindexPath } from "../lib/seo";
import { jsonLdScript, organizationLd, websiteLd } from "../lib/structured-data";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { initAnalytics } from "../lib/analytics";
import { captureClickId } from "../lib/click-id";
import { recordVisitorEvent, watchCallClicks } from "../lib/visitor-tracking";
import { SiteHeader } from "../components/site/SiteHeader";
import { SiteFooter } from "../components/site/SiteFooter";
import { StickyCallBar } from "../components/site/StickyCallBar";
import { CallDealsModal } from "../components/site/CallDealsModal";
import { CurrencyProvider } from "../components/site/CurrencyContext";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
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
      // Proves ownership of the site to Google Search Console. Keep it: removing it unverifies.
      {
        name: "google-site-verification",
        content: "AJFYMz8-yEzMKEtdZrWLE_V3mbREZBZoqRpXnGvxAT8",
      },
      // Google Business Profile verification. Keep it: removing it unverifies.
      {
        name: "business-profile-verification",
        content: "XD5otiCR0JC2GL67Vsaz7_gkdjF6p9-TCy6Z1h-00yU",
      },
      { title: "FaresDream — Compare Cheap Flights & Wholesale Airfare" },
      {
        name: "description",
        content:
          "Compare flight ticket prices and book cheap air tickets with FaresDream. Wholesale fares and a 24/7 phone concierge.",
      },
      { property: "og:title", content: "FaresDream — Compare Cheap Flights" },
      {
        property: "og:description",
        content: "Wholesale airfare deals, instant booking and round-the-clock travel support.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      // Guide, destination and airline page heroes still load from Unsplash.
      { rel: "preconnect", href: "https://images.unsplash.com" },
      {
        rel: "preload",
        href: "/fonts/Inter-latin.woff2",
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
      {
        rel: "preload",
        href: "/fonts/PlusJakartaSans-latin.woff2",
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
      { rel: "icon", href: "/favicon.svg?v=2", type: "image/svg+xml" },
      { rel: "icon", href: "/favicon.png?v=2", type: "image/png", sizes: "96x96" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png?v=2" },
    ],
    scripts: [jsonLdScript([organizationLd(), websiteLd()])],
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
        <CanonicalLink />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

/** One canonical address per page, so Google never splits rankings between URL variants. */
function CanonicalLink() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  if (isNoindexPath(pathname)) return null;
  return <link rel="canonical" href={canonicalUrl(pathname)} />;
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  useEffect(() => {
    captureClickId();
    initAnalytics();
    return watchCallClicks();
  }, []);

  const pathname = useLocation({ select: (l) => l.pathname });
  useEffect(() => {
    recordVisitorEvent("page_view");
  }, [pathname]);

  return (
    <QueryClientProvider client={queryClient}>
      <CurrencyProvider>
        <SiteHeader />
        {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
        <main id="main-content">
          <Outlet />
        </main>
        <SiteFooter />
        <StickyCallBar />
        <CallDealsModal />
      </CurrencyProvider>
    </QueryClientProvider>
  );
}
