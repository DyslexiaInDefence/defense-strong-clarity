import { useEffect, useRef } from "react";
import { Outlet, useLocation } from "@/lib/router-compat";
import { trackPageView } from "@/lib/gtag";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import CookieBanner from "@/components/CookieBanner";
import LastUpdated from "@/components/LastUpdated";
import { PAGE_BREADCRUMBS } from "@/data/pageBreadcrumbs";

const Layout = () => {
  const { pathname, search } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  // The initial page view is sent by gtag('config') once analytics consent is
  // given (see CookieBanner); send one for each later client-side route change.
  const isFirstView = useRef(true);
  useEffect(() => {
    if (isFirstView.current) {
      isFirstView.current = false;
      return;
    }
    trackPageView(pathname + search);
  }, [pathname, search]);

  // Pages that draw their own page trail (PageTrail or an inline trail) skip the automatic one.
  const showBreadcrumbs = pathname !== "/" && !PAGE_BREADCRUMBS[pathname.replace(/\/$/, "")];

  // Unlisted newsletter web copies render without site chrome.
  if (pathname.startsWith("/newsletters/")) return <Outlet />;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      {showBreadcrumbs && <Breadcrumbs />}
      <main data-inner-page={pathname !== "/" ? "" : undefined}>
        <Outlet />
        <LastUpdated />
      </main>
      <Footer />
      <CookieBanner />
    </div>
  );
};

export default Layout;
