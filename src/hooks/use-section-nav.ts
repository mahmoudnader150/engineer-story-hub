import { useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";

/** Scrolls to a home-page section, going to the home page first when needed. */
export function useSectionNav() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  return useCallback(
    (id: string) => {
      const scroll = () => document.getElementById(id)?.scrollIntoView();
      if (document.getElementById(id)) {
        scroll();
        return;
      }
      if (pathname !== "/") navigate("/");
      setTimeout(scroll, 100);
    },
    [pathname, navigate]
  );
}
