import React, { createContext, useContext, useEffect, useState, useCallback } from "react";

const RouterContext = createContext(null);

function getCurrentPath() {
  return window.location.pathname || "/";
}

export function RouterProvider({ children }) {
  const [path, setPath] = useState(getCurrentPath());

  useEffect(() => {
    const onPopState = () => setPath(getCurrentPath());
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigate = useCallback((to) => {
    if (to === getCurrentPath()) return;
    window.history.pushState({}, "", to);
    setPath(to);
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }, []);

  return (
    <RouterContext.Provider value={{ path, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx) throw new Error("useRouter must be used inside a RouterProvider");
  return ctx;
}

// Matches a path against a pattern like "/institution/:slug".
// Returns a params object on match, or null.
export function matchPath(pattern, path) {
  const patternParts = pattern.split("/").filter(Boolean);
  const pathParts = path.split("/").filter(Boolean);
  if (patternParts.length !== pathParts.length) return null;

  const params = {};
  for (let i = 0; i < patternParts.length; i++) {
    const p = patternParts[i];
    const actual = decodeURIComponent(pathParts[i]);
    if (p.startsWith(":")) {
      params[p.slice(1)] = actual;
    } else if (p !== actual) {
      return null;
    }
  }
  return params;
}

export function Link({ to, className, children, onClick }) {
  const { navigate } = useRouter();
  return (
    <a
      href={to}
      className={className}
      onClick={(e) => {
        e.preventDefault();
        if (onClick) onClick();
        navigate(to);
      }}
    >
      {children}
    </a>
  );
}
