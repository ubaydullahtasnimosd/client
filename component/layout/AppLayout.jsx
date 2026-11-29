import { useEffect } from "react";
import { Outlet } from "react-router-dom";
import { useLocation, useNavigationType } from "react-router-dom";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { MobileBottomNav } from "./MobileBottomNav";
import { useLanguage } from "../../locales/i18n";

export const AppLayout = () => {
  const location = useLocation();
  const navigationType = useNavigationType();
  const { lang } = useLanguage();

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    if (navigationType !== "POP") {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    }
  }, [location.pathname, location.search, navigationType]);

  return (
    <div className="pb-16 lg:pb-0">
      <Header />
      <Outlet />
      <Footer />
      <MobileBottomNav />
    </div>
  );
};
